import { action } from "storybook/actions";

import type { FormPageSchema, FormSchema } from "../../form/structure";

import { NotEmptyStringValidator } from "../../form/structure/validation";
import { isSummaryPageValid } from "../../utils/validationUtils";

const page1: FormPageSchema = {
  name: "event1",
  title: "Side 1",
  sections: [
    {
      name: "event1-helpText",
      input: {
        type: "helpTextBox",
        props: {
          text: "Kort og nyttig (nødvendig) informasjon til søker.",
        },
      },
    },
    {
      name: "short-text",
      title: "Kort tekst",
      input: {
        type: "text",
        required: false,
        defaultValue: "Passer kun for kort tekst",
      },
    },
    {
      name: "textArea_section_1",
      title: "Lengre tekst",
      input: {
        type: "textArea",
        validation: NotEmptyStringValidator({
          message: "Obligatorisk felt",
        }),
      },
    },
    {
      name: "fileUpload_section_1",
      title: "Filer uten virus",
      input: {
        type: "fileUpload",
        required: false,
      },
    },
  ],
};

const summaryPage = {
  name: "summary",
  title: "Oppsummering",
  validateAfter: ["*"],
  isPageValid: isSummaryPageValid,
  sections: [
    {
      name: "summary",
      input: { type: "summary" },
    },
  ],
} as FormPageSchema;

export const simpleDemoFormSchema: FormSchema = {
  name: "Simple",
  title: "Enkelt lite skjema",
  pages: [page1, summaryPage],
  allowUnfinishedPages: true,
  useInternationalization: false,
  useSessionStorage: false,
  onSubmit: (data: unknown) => action("Form submitted")(data),
};

export const simpleDemoSingleColumnFormSchema: FormSchema = {
  name: "Simple",
  category: "GG-1337",
  title: "Enkelt lite skjema",
  pages: [page1],
  allowUnfinishedPages: true,
  useInternationalization: false,
  useSessionStorage: false,
  onSubmit: (data: unknown) => action("Form submitted")(data),
};
