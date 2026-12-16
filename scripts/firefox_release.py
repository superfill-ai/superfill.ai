"""Package Firefox with its build inputs and test the reviewer's rebuild command."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
INPUTS = (
    ".gitignore", "CHANGELOG.md", "LICENSE", "babel.config.js", "biome.json",
    "bun.lock", "components.json", "package.json", "tsconfig.json", "wxt.config.ts",
    "scripts", "src", "public", "tests",
)
PUBLIC_INPUTS = {
    "WXT_WEBSITE_URL": r"https://[a-zA-Z0-9.-]+/?",
    "WXT_SUPABASE_URL": r"https://[a-zA-Z0-9.-]+/?",
    "WXT_SUPABASE_PUBLISHABLE_KEY": r"sb_publishable_[A-Za-z0-9_-]+",
}


def public_config(values):
    config = {}
    for key, pattern in PUBLIC_INPUTS.items():
        if not re.fullmatch(pattern, values.get(key, "")):
            raise ValueError(f"Missing or invalid public build input: {key}")
        config[key] = values[key]
    return config


def write_file(archive, name, data):
    # Identical timestamps and Unix file modes across checkouts.
    entry = ZipInfo(name)
    entry.external_attr = 0o100644 << 16
    archive.writestr(entry, data, compress_type=ZIP_DEFLATED, compresslevel=9)


def hashes(path):
    with ZipFile(path) as archive:
        return {n: hashlib.sha256(archive.read(n)).hexdigest() for n in archive.namelist()}


def verify(expected, actual):
    changed = sorted(k for k in expected.keys() | actual.keys() if expected.get(k) != actual.get(k))
    if changed:
        raise ValueError("Firefox rebuild differs: " + ", ".join(changed))
    print(f"Verified all {len(actual)} Firefox files")


def rebuild():
    root = ROOT
    config = public_config(json.loads((root / "firefox-public.json").read_text()))
    if not (root / ".gitignore").is_file() or list(root.glob(".env*")):
        raise ValueError("Extract the complete source into an empty directory, retaining .gitignore")
    env = {k: os.environ[k] for k in ("PATH", "HOME", "TMPDIR", "LANG") if k in os.environ}
    env.update(SKIP_INSTALL_SIMPLE_GIT_HOOKS="1", TZ="UTC")
    subprocess.run(["bun", "install", "--frozen-lockfile"], cwd=root, env=env, check=True)
    subprocess.run(["bun", "run", "build:firefox"], cwd=root, env={**env, **config}, check=True)
    output = root / ".output/firefox-mv2"
    version = json.loads((root / "package.json").read_text())["version"]
    if json.loads((output / "manifest.json").read_text())["version"] != version:
        raise ValueError("Firefox version differs from package.json")
    worker = root / "node_modules/pdfjs-dist/build/pdf.worker.mjs"
    if worker.read_bytes() != (output / "pdf.worker.mjs").read_bytes():
        raise ValueError("PDF.js worker differs from the locked package")

    target = root / f".output/superfillai-{version}-firefox.zip"
    with ZipFile(target, "w") as archive:
        for file in sorted(output.rglob("*")):
            if not file.is_file():
                continue
            data = file.read_bytes()
            if file.suffix == ".js":
                # Unminified Rolldown region comments contain the absolute WXT entrypoint path.
                base = (root.as_posix() + "/").encode()
                data = b"".join(
                    line.replace(base, b"") if line.lstrip().startswith(br"//#region \0virtual:wxt-") else line
                    for line in data.splitlines(keepends=True)
                )
            write_file(archive, file.relative_to(output).as_posix(), data)
    expected = root / "firefox-hashes.json"
    if expected.exists():
        verify(json.loads(expected.read_text()), hashes(target))
    print(f"Built {target}")


def package():
    config = public_config(os.environ)
    version = json.loads((ROOT / "package.json").read_text())["version"]
    name = f"superfillai-{version}"
    bun = subprocess.check_output(["bun", "--version"], text=True).strip()
    node = subprocess.check_output(["node", "--version"], text=True).strip()
    instructions = f"""Superfill.ai {version} for Firefox

Extract this ZIP into an empty folder, keeping .gitignore and CHANGELOG.md for Tailwind.
Install Bun {bun}, Node.js {node} and Python 3.11 or newer. From the extracted folder run

    python3 scripts/firefox_release.py rebuild

The script installs dependencies from bun.lock using bun install --frozen-lockfile
and builds the extension with bun run build:firefox. Registry access is required.
firefox-public.json supplies the public app URLs and Supabase client publishable key.
No credentials, private environment files or Git checkout are needed.

Application sources are under src. WXT and Vite bundle them without Firefox JS
minification. The script makes WXT region comments relative to the project root.
The PDF.js worker is copied unchanged from the locked pdfjs-dist package.
Compare .output/{name}-firefox.zip against the unsigned upload. The script checks
each extracted file against firefox-hashes.json using SHA-256.
"""
    tracked = subprocess.check_output(
        ["git", "ls-files", "-z", "--", *INPUTS], cwd=ROOT, text=True
    ).strip("\0").split("\0")
    with TemporaryDirectory(prefix="firefox-release-") as tmp:
        work = Path(tmp)
        sources = work / f"{name}-sources.zip"
        with ZipFile(sources, "w") as archive:
            for relative in tracked:
                file = ROOT / relative
                if file.is_symlink() or file.name.startswith(".env"):
                    raise ValueError(f"Unexpected source input: {relative}")
                write_file(archive, relative, file.read_bytes())
            write_file(archive, "firefox-public.json", json.dumps(config, indent=2))
            write_file(archive, "README.txt", instructions)

        def build_in(folder):
            with ZipFile(sources) as archive:
                archive.extractall(folder)
            subprocess.run([sys.executable, "scripts/firefox_release.py", "rebuild"], cwd=folder, check=True)
            return folder / f".output/{name}-firefox.zip"

        package_zip = build_in(work / "build")
        expected = hashes(package_zip)
        with ZipFile(sources, "a") as archive:
            write_file(archive, "firefox-hashes.json", json.dumps(expected, indent=2))
        # Test the finished source archive in a different directory before exposing either ZIP.
        rebuilt = build_in(work / "review")
        verify(expected, hashes(rebuilt))
        output = ROOT / ".output"
        output.mkdir(exist_ok=True)
        for path in (package_zip, sources):
            shutil.copyfile(path, output / path.name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("package", "rebuild"))
    if parser.parse_args().command == "package":
        package()
    else:
        rebuild()
