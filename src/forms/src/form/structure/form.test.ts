import { expect, it } from "vitest";

import { definePageDefaultValues, defineFormSections, FormSection } from ".";
import { mockForm, mockPage, mockSections } from "../../test/mockForm";

it("Defines default values", () => {
  const should = {
    input: "",
    radio: [],
    subsection: false,
  };
  expect(definePageDefaultValues(mockSections, mockPage, mockForm)).toEqual(should);
});

it("Defines sections", () => {
  const sections = defineFormSections(mockSections, mockPage);

  expect(sections).toHaveLength(2);
  expect(sections.every((section) => section instanceof FormSection)).toBeTruthy();
});
