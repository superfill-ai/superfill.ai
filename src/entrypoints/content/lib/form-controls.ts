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
