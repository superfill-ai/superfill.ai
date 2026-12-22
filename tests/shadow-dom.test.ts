import { afterEach, describe, expect, mock, test } from "bun:test";
import { installDom, requiredElement } from "./dom-fixture";
import {
  createService,
  detectWithService,
  handleFill,
} from "./form-test-helpers";

const extensionBrowser: {
  dom?: { openOrClosedShadowRoot: (host: HTMLElement) => ShadowRoot | null };
} = {};
mock.module("wxt/browser", () => ({ browser: extensionBrowser }));

afterEach(() => {
  delete extensionBrowser.dom;
});

function setup() {
  installDom(
    '<profile-card></profile-card><div id="open"></div><input id="city" aria-label="City">',
    "https://fixture.test/shadow",
  );
  const host = requiredElement(document, "profile-card", HTMLElement);
  const closed = host.attachShadow({ mode: "closed" });
  const nestedHost = closed.appendChild(document.createElement("section"));
  const nested = nestedHost.attachShadow({ mode: "closed" });
  nested.innerHTML =
    '<input id="name" aria-label="Full name" autocomplete="name">';
  const open = requiredElement(document, "#open", HTMLElement).attachShadow({
    mode: "open",
  });
  open.innerHTML = '<input id="email" aria-label="Email" type="email">';
  return { host, closed, nestedHost, nested };
}

describe("shadow DOM form detection", () => {
  test("resolves labels and hints inside the field's own shadow root", async () => {
    installDom(
      `<label for="field" id="title">Email</label>
       <span id="hint">Work email</span><profile-card></profile-card>`,
      "https://fixture.test/shadow-labels",
    );
    const root = requiredElement(
      document,
      "profile-card",
      HTMLElement,
    ).attachShadow({ mode: "open" });
    root.innerHTML = `
      <label for="field" id="title">City</label>
      <span id="hint">Current residence</span>
      <input id="field" aria-labelledby="title" aria-describedby="hint">
    `;
    const service = createService();
    await detectWithService(service);
    const [field] = service.getCachedFields();
    expect(field.metadata.labelTag).toBe("City");
    expect(field.metadata.labelAria).toBe("City");
    expect(field.metadata.helperText).toBe("Current residence");
    expect(field.metadata.fieldPurpose).toBe("city");
  });

  test("keeps same-named radio groups separate across shadow boundaries", async () => {
    installDom(
      `<profile-card></profile-card>
       <input type="radio" name="contact" value="page" aria-label="Page choice" checked>`,
      "https://fixture.test/shadow-radios",
    );
    const root = requiredElement(
      document,
      "profile-card",
      HTMLElement,
    ).attachShadow({ mode: "open" });
    root.innerHTML = `
      <div role="radiogroup" aria-label="Contact method">
        <input type="radio" name="contact" value="letter" aria-label="Letter" checked>
        <input type="radio" name="contact" value="call" aria-label="Call">
      </div>
    `;
    const service = createService();
    await detectWithService(service);
    const fields = service.getCachedFields();
    const field = fields.find((f) => f.element.getRootNode() === root);
    if (!field) throw new Error("Missing radio group");
    expect(field.metadata.currentValue).toBe("letter");
    expect(field.metadata.options?.map((option) => option.label)).toEqual([
      "Letter",
      "Call",
    ]);
    expect(fields).toHaveLength(2);
    const result = await handleFill(
      [{ fieldOpid: field.opid, value: "call" }],
      { isMainFrame: true },
      service,
    );
    expect(result.succeeded).toBe(1);
    expect(
      requiredElement(root, '[value="call"]', HTMLInputElement).checked,
    ).toBe(true);
    expect(requiredElement(document, "input", HTMLInputElement).checked).toBe(
      true,
    );
  });

  test("fills nested closed roots via the extension API without opening them", async () => {
    const { host, closed, nestedHost, nested } = setup();
    const roots = new Map([
      [host, closed],
      [nestedHost, nested],
    ]);
    extensionBrowser.dom = {
      openOrClosedShadowRoot: (element) => roots.get(element) ?? null,
    };
    const service = createService();
    await detectWithService(service);
    const fields = service.getCachedFields();
    expect(fields.map((f) => f.metadata.id).sort()).toEqual([
      "city",
      "email",
      "name",
    ]);
    const input = requiredElement(nested, "input", HTMLInputElement);
    const field = fields.find((f) => f.element === input);
    if (!field) throw new Error("Missing nested field");
    const result = await handleFill(
      [{ fieldOpid: field.opid, value: "Test Person" }],
      { isMainFrame: true },
      service,
    );
    expect(result.succeeded).toBe(1);
    expect(input.value).toBe("Test Person");
    expect(host.shadowRoot).toBeNull();
    expect(nestedHost.shadowRoot).toBeNull();
  });

  test("uses Firefox's read-only shadow root property", async () => {
    const { host, closed, nestedHost, nested } = setup();
    Object.defineProperty(host, "openOrClosedShadowRoot", { value: closed });
    Object.defineProperty(nestedHost, "openOrClosedShadowRoot", {
      value: nested,
    });
    const service = createService();
    await detectWithService(service);
    expect(service.getCachedFields().map((f) => f.metadata.id)).toContain(
      "name",
    );
    expect(host.shadowRoot).toBeNull();
  });

  test("keeps ordinary and open-root fields when access is missing or throws", async () => {
    const { host } = setup();
    const service = createService();
    const ids = async () => {
      await detectWithService(service);
      return service
        .getCachedFields()
        .map((f) => f.metadata.id)
        .sort();
    };
    expect(await ids()).toEqual(["city", "email"]);
    extensionBrowser.dom = {
      openOrClosedShadowRoot(element) {
        if (element === host) throw new Error("Access denied");
        return null;
      },
    };
    expect(await ids()).toEqual(["city", "email"]);
  });
});
