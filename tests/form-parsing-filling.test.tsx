import { describe, expect, test } from "bun:test";
import { normalizeDOMField } from "@/lib/autofill/normalized-field";
import { installDom, requiredElement } from "./dom-fixture";
import {
  createService,
  detectDocument,
  detectSerializedFrame,
  detectWithService,
  handleFill,
} from "./form-test-helpers";

describe("form parsing fixtures", () => {
  test("sends only option values and labels in form snapshots", async () => {
    const html = `
      <form>
        <label for="color">Color</label>
        <select id="color"><option value="r">Red</option></select>
        <input type="radio" name="size" aria-label="Small" value="s" />
      </form>
    `;
    const { forms } = await detectDocument(html);
    const frame = await detectSerializedFrame(html, 12);
    for (const snapshot of [forms, frame]) {
      expect(snapshot[0].fields.map((field) => field.metadata.options)).toEqual(
        [[{ value: "r", label: "Red" }], [{ value: "s", label: "Small" }]],
      );
      expect(structuredClone(snapshot)).toEqual(snapshot);
    }
  });

  test("uses ARIA references in the specified order and skips missing IDs", async () => {
    const { fields } = await detectDocument(`
      <form>
        <span id="part">name</span>
        <span id="prefix"> First </span>
        <span id="example">e.g. Ada</span>
        <span id="hint">As on your ID</span>
        <input aria-labelledby="prefix   missing part"
               aria-describedby="hint missing example" />
      </form>
    `);

    expect(fields).toHaveLength(1);
    expect(fields[0].metadata.labelAria).toBe("First name");
    expect(fields[0].metadata.fieldPurpose).toBe("name.first");
    expect(fields[0].metadata.helperText).toBe("As on your ID e.g. Ada");
  });

  test("distinguishes the radio group question from each option's label", async () => {
    const { fields, service } = await detectDocument(`
      <div role="radiogroup" aria-labelledby="question subject">
        <span id="question">Preferred</span><span id="subject">contact</span>
        <span id="work">Work</span><span id="home">Home</span><span id="number">phone</span>
        <input type="radio" name="contact" value="a" aria-labelledby="work number" />
        <input type="radio" name="contact" value="b" aria-labelledby="home number" />
      </div>
    `);

    expect(fields[0].metadata.labelTag).toBe("Preferred contact");
    expect(fields[0].metadata.options?.map((option) => option.label)).toEqual([
      "Work phone",
      "Home phone",
    ]);
    const result = await handleFill(
      [{ fieldOpid: fields[0].opid, value: "Home phone" }],
      { isMainFrame: true },
      service,
    );
    expect(result.succeeded).toBe(1);
    expect(
      requiredElement(document, "input:checked", HTMLInputElement).value,
    ).toBe("b");
  });

  test("keeps nonbreaking spaces inside ARIA reference IDs", async () => {
    const { fields } = await detectDocument(`
      <span id="field&#160;title">City</span>
      <span id="hint&#160;city">Current residence</span>
      <input name="place" aria-labelledby="field&#160;title" aria-describedby="hint&#160;city" />
    `);

    expect(fields).toHaveLength(1);
    expect(fields[0].metadata.labelAria).toBe("City");
    expect(fields[0].metadata.helperText).toBe("Current residence");
  });

  test("separates radio groups with the same name but different forms", async () => {
    const { fields } = await detectDocument(`
      <form><input type="radio" name="method" value="a" aria-label="Pickup" checked /></form>
      <form><input type="radio" name="method" value="b" aria-label="Courier" checked /></form>
    `);
    expect(fields.map((field) => field.metadata.currentValue)).toEqual([
      "a",
      "b",
    ]);
    expect(fields.map((field) => field.metadata.options?.length)).toEqual([
      1, 1,
    ]);
  });

  test("does not let a radio borrow a neighboring group's legend", async () => {
    const { fields } = await detectDocument(`
      <input type="radio" name="contact" aria-label="Work" />
      <fieldset>
        <legend>Delivery method</legend>
        <label><input type="radio" name="delivery" value="a" />Pickup</label>
        <label><input type="radio" name="delivery" value="b" />Courier</label>
      </fieldset>
    `);
    expect(
      fields.map(({ metadata }) => metadata.labelTag ?? metadata.labelAria),
    ).toEqual(["Work", "Delivery method"]);
  });

  test("keeps direct labels and falls back when no description resolves", async () => {
    const { fields } = await detectDocument(`
      <form>
        <span id="title">Other label</span>
        <input aria-label="City" aria-labelledby="title" aria-describedby="missing" />
        <span class="hint">Where you live</span>
      </form>
    `);

    expect(fields[0].metadata.labelAria).toBe("City");
    expect(fields[0].metadata.helperText).toBe("Where you live");
  });

  test("scopes frame snapshots while preserving duplicate highlight indices across frames", async () => {
    const firstFrame = await detectSerializedFrame(
      `
        <form id="profile">
          <label for="name">Name</label>
          <input id="name" name="name" autocomplete="name" />
        </form>
      `,
      17,
    );

    const secondFrame = await detectSerializedFrame(
      `
        <form id="profile">
          <label for="name">Name</label>
          <input id="name" name="name" autocomplete="name" />
        </form>
      `,
      42,
    );

    const fields = [...firstFrame, ...secondFrame].flatMap(
      (form) => form.fields,
    );

    expect(fields.map((field) => field.frameId)).toEqual([17, 42]);
    expect(fields.map((field) => field.highlightIndex)).toEqual([0, 0]);
    expect(new Set(fields.map((field) => field.opid)).size).toBe(2);
  });

  test("keeps duplicate labels when they belong to separate forms", async () => {
    const { fields } = await detectDocument(`
      <form id="personal">
        <label for="personal-email">Email</label>
        <input id="personal-email" name="email" type="email" />
      </form>
      <form id="work">
        <label for="work-email">Email</label>
        <input id="work-email" name="email" type="email" />
      </form>
    `);

    expect(fields.map((field) => field.formOpid)).toHaveLength(2);
    expect(fields.map((field) => field.metadata.labelTag)).toEqual([
      "Email",
      "Email",
    ]);
  });

  test("preserves autocomplete token granularity for names and address lines", async () => {
    const { fields } = await detectDocument(`
      <form id="granular">
        <label for="first">First name</label>
        <input id="first" autocomplete="section-blue shipping given-name" />
        <label for="last">Last name</label>
        <input id="last" autocomplete="family-name" />
        <label for="address1">Address line 1</label>
        <input id="address1" autocomplete="address-line1" />
        <label for="address2">Street 2</label>
        <input id="address2" />
      </form>
    `);

    expect(fields.map((field) => field.metadata.fieldPurpose)).toEqual([
      "name.first",
      "name.last",
      "address.line1",
      "address.line2",
    ]);
    expect(normalizeDOMField(fields[0]).autocompleteTokens).toEqual([
      "section-blue",
      "shipping",
      "given-name",
    ]);
  });

  test("detects checkbox and radio controls from the DOM path", async () => {
    const { fields } = await detectDocument(`
      <form id="preferences">
        <label for="subscribe">Subscribe</label>
        <input id="subscribe" name="subscribe" type="checkbox" />
        <fieldset>
          <legend>Contact preference</legend>
          <label for="email-pref">Email</label>
          <input id="email-pref" name="contact" type="radio" value="email" />
        </fieldset>
      </form>
    `);

    expect(fields.map((field) => field.metadata.fieldType)).toEqual([
      "checkbox",
      "radio",
    ]);
  });

  test("rebuilds the dynamic form cache when the DOM changes", async () => {
    installDom(
      `
        <form id="step-one">
          <label for="name">Name</label>
          <input id="name" name="name" autocomplete="name" />
        </form>
      `,
      "https://fixture.test/step-one",
    );
    const service = createService();
    await detectWithService(service);

    document.body.innerHTML = `
      <form id="step-two">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" />
      </form>
    `;
    await detectWithService(service);

    expect(
      service.getCachedFields().map((field) => field.metadata.labelTag),
    ).toEqual(["Email"]);
  });

  test("does not reuse stale field IDs after the DOM cache rebuilds", async () => {
    installDom(
      `
        <form id="step-one">
          <label for="first">First</label>
          <input id="first" name="first" />
        </form>
      `,
      "https://fixture.test/stale-opid",
    );
    const service = createService();
    const firstFields = (await detectWithService(service)).flatMap(
      (form) => form.fields,
    );
    const staleOpid = firstFields[0].opid;

    document.body.innerHTML = `
      <form id="step-two">
        <label for="last">Last</label>
        <input id="last" name="last" />
      </form>
    `;
    const secondFields = (await detectWithService(service)).flatMap(
      (form) => form.fields,
    );
    const last = requiredElement(document, "#last", HTMLInputElement);

    const result = await handleFill(
      [{ fieldOpid: staleOpid, value: "Stale" }],
      { isMainFrame: true },
      service,
    );

    expect(secondFields[0].opid).not.toBe(staleOpid);
    expect(result.ok).toBe(false);
    expect(result.outcomes[0]?.status).toBe("skipped");
    expect(last.value).toBe("");
  });

  test("keeps current values for partially-filled fields", async () => {
    const { fields } = await detectDocument(`
      <form id="partial">
        <label for="first">First name</label>
        <input id="first" autocomplete="given-name" value="Mi" />
        <label for="last">Last name</label>
        <input id="last" autocomplete="family-name" />
      </form>
    `);

    expect(fields.map((field) => field.metadata.currentValue)).toEqual([
      "Mi",
      "",
    ]);
  });
});
