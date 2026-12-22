export function getFieldRoot(element: Element): Document | ShadowRoot {
  const root = element.getRootNode();
  return root instanceof ShadowRoot ? root : element.ownerDocument;
}

export function getRadioGroupElements(
  element: HTMLInputElement,
): HTMLInputElement[] {
  if (element.type !== "radio" || !element.name) return [element];

  const radios = getFieldRoot(element).querySelectorAll<HTMLInputElement>(
    `input[type="radio"][name="${CSS.escape(element.name)}"]`,
  );
  return Array.from(radios).filter((radio) => radio.form === element.form);
}

export function cleanText(text: string): string | null {
  const cleaned = text
    .replace(/[\n\r\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned.length > 0 && cleaned.length < 200 ? cleaned : null;
}

export function referencedText(
  element: Element,
  ids: string | null,
): string | null {
  if (!ids) return null;
  const root = getFieldRoot(element);
  const text = ids
    .split(/[\t\n\f\r ]+/)
    .map((id) => root.getElementById(id)?.textContent)
    .join(" ");
  return cleanText(text);
}

export function findAriaLabel(element: Element): string | null {
  return (
    cleanText(element.getAttribute("aria-label") ?? "") ??
    referencedText(element, element.getAttribute("aria-labelledby"))
  );
}

export function getRadioOptionLabel(element: HTMLInputElement): string | null {
  const parentLabel = element.closest("label");
  if (parentLabel) {
    const clone = parentLabel.cloneNode(true) as HTMLLabelElement;
    for (const input of clone.querySelectorAll("input")) {
      input.remove();
    }
    const text = cleanText(clone.textContent || "");
    if (text) return text;
  }

  if (element.id) {
    const label = getFieldRoot(element).querySelector<HTMLLabelElement>(
      `label[for="${CSS.escape(element.id)}"]`,
    );
    if (label) {
      const text = cleanText(label.textContent || "");
      if (text) return text;
    }
  }

  return findAriaLabel(element);
}
