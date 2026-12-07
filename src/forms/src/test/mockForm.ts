import type { FormSchema } from "../form/structure";

import { Form, NotEmptyStringValidator, SpecificOption } from "..";
import { selectOneOptions } from "../stories/schemas/BaseForm";

/**
 * For use in unit tests
 * Please try to keep this structure simple
 * If we have need for automated testing of
 * complex interactions across sections and pages
 * consider adopting an e2e test framework instead
 */
export const mockSections = [
  {
    name: "input",
    title: "An input field",
    input: {
      type: "text",
      validation: NotEmptyStringValidator({ message: "" }),
    },
  },
  {
    name: "radio",
    title: "Radio buttons",
    input: {
      type: "radio",
      options: selectOneOptions,
      validation: SpecificOption()(selectOneOptions),
    },
    sections: [
      {
        name: "subsection",
        title: "Can I merge this?",
        input: {
          type: "checkbox",
          props: {
            label: "Sure",
          },
        },
      },
    ],
  },
];

const mockPageSchema = {
  name: "page",
  title: "Test Page",
  sections: mockSections,
};

const mockFormSchema: FormSchema = {
  title: "Test Form",
  name: "form",
  pages: [mockPageSchema],
  useInternationalization: false,
};

export const mockForm = new Form(mockFormSchema);

export const mockPage = mockForm.pages[0];
