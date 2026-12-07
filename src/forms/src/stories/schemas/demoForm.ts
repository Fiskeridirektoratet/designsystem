import { action } from "storybook/actions";

import type { FormPageSchema, FormSchema } from "../../form/structure";

import { isSummaryPageValid } from "../..";

const generateOption = (num: number) => ({ label: `Alternativ ${num}`, value: `option${num}` });

const options = [
  { label: "Alle alternativ", value: "only_one" },
  { label: "Kan velges", value: "can_be_chosen" },
  { label: "Blant flere", value: "among_multitudes" },
];

const options1 = [
  { label: "Kun ett alternativ", value: "only_one" },
  { label: "Kan velges", value: "can_be_chosen" },
  { label: "Blant flere", value: "among_multitudes" },
];

const page1: FormPageSchema = {
  name: "event1",
  title: "Side 1",
  sections: [
    {
      name: "short-text",
      title: "text seksjon",
      input: {
        type: "text",
        defaultValue: "Passer kun for kort tekst",
      },
    },
    {
      name: "textArea_section_1",
      title: "textArea seksjon",
      input: {
        type: "textArea",
        defaultValue:
          "{\n" +
          '      name: "textArea_section_1",\n' +
          '      title: "textArea seksjon",\n' +
          "      input: {\n" +
          '        type: "textArea",\n' +
          '        defaultValue: "no recursion!",\n' +
          "      },\n" +
          "    }",
      },
    },
    {
      name: "time-section",
      title: "time seksjon",
      input: {
        type: "time",
      },
    },
    {
      name: "date-section",
      title: "date seksjon",
      input: {
        type: "date",
      },
    },
    {
      name: "event1-block-header",
      input: {
        type: "block-header",
        props: { text: "block-header seksjon" },
      },
    },
    {
      name: "fileUpload_section_1",
      title: "fileUpload seksjon",
      input: {
        required: false,
        type: "fileUpload",
      },
    },
    {
      name: "event1-helpText",
      input: {
        type: "helpTextBox",
        props: {
          text: "helpTextBox seksjon skal inneholde kort og nyttig informasjon til søker.",
        },
      },
    },
    {
      name: "event2-row-1",
      input: {
        type: "row",
      },
      sections: [
        {
          name: "text-field",
          title: "text seksjon",
          input: {
            type: "text",
          },
        },
        {
          name: "number-field",
          title: "number seksjon",
          input: {
            type: "number",
          },
        },
      ],
    },
    {
      name: "event2-row-2",
      input: {
        type: "row",
      },
      sections: [
        {
          name: "integer-field",
          title: "integer seksjon",
          input: {
            type: "integer",
          },
        },
        {
          name: "digits-field",
          title: "digits seksjon",
          input: {
            type: "digits",
          },
        },
      ],
    },
    {
      name: "number-with-previous-value-field",
      title: "number-with-previous-value seksjon",
      input: {
        type: "number-with-previous-value",
        postUnit: "units",
        props: {
          placeholder: "1337",
          summaryLabels: {
            withValue: {
              title: "New number:",
              subText: "(Changed from 1337 units)",
            },
            withoutValue: {
              title: "Unchanged number:",
            },
          },
        },
      },
    },
    {
      name: "coordinate-field",
      title: "coordinate seksjon",
      input: {
        type: "coordinate",
      },
    },
  ],
};

const page2: FormPageSchema = {
  name: "event2",
  title: "Side 2",
  sections: [
    {
      name: "event2-discovered",
      title: "Oppdaget dato",
      input: {
        type: "date",
        props: {
          disabled: true,
        },
      },
    },
    {
      name: "checkboxGroup-section",
      title: "checkboxGroup seksjon",
      input: {
        type: "checkboxGroup",
        options: options,
      },
    },
    {
      name: "checkbox-section",
      title: "enkel checkbox seksjon",
      input: {
        type: "checkbox",
        props: {
          label: "kan velges",
        },
      },
    },
    {
      name: "radio-section",
      title: "radio seksjon",
      input: {
        type: "radio",
        options: options1,
      },
    },
    {
      name: "selectOne-section",
      title: "selectOne seksjon",
      input: {
        type: "selectOne",
        options: options1,
      },
    },
    {
      name: "dropdown-section",
      title: "dropdown seksjon",
      input: {
        type: "dropdown",
        options: [1, 2, 3, 4, 5].map(generateOption),
      },
    },
    {
      name: "alert-warning-2",
      title: "Warning",
      showOnSummary: false,
      input: {
        type: "alert",
        props: {
          content: "alert seksjoner som denne viser ikon, overksrift, og tekst.",
          type: "warning",
          icon: "Attention",
        },
      },
    },
    {
      name: "event1-helpText",
      input: {
        type: "helpTextBox",
        props: {
          text: "adaptive-single-option-select seksjonen er endrer seg basert på hvor mange alternativer den har:",
        },
      },
    },
    {
      name: "adaptive_5",
      title: "5 alternativer",
      input: {
        type: "adaptive-single-option-select",
        options: [1, 2, 3, 4, 5].map(generateOption),
      },
    },
    {
      name: "adaptive9",
      title: "9 alternativer",
      input: {
        type: "adaptive-single-option-select",
        options: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(generateOption),
      },
    },
    {
      name: "adaptive13",
      title: "13 alternativer",
      input: {
        type: "adaptive-single-option-select",
        options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(generateOption),
      },
    },
    {
      name: "button-section",
      input: {
        type: "button",
        options: [
          {
            label: "button seksjon",
            value: "boop!",
            props: {
              onClick: () => {
                alert("boop!");
              },
            },
          },
        ],
      },
    },
    {
      name: "Confirmation",
      input: {
        type: "consent",
        props: {
          description: "Jeg har trykket på knappen over. Helt sant!",
          checkboxLabel: "Jeg lover",
        },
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

export const demoFormSchema: FormSchema = {
  allowUnfinishedPages: true,
  name: "Default",
  title: "Oversikt over skjemaseksjoner",
  pages: [page1, page2, summaryPage],
  useInternationalization: false,
  useSessionStorage: false,
  onSubmit: (data: unknown) => action("Form submitted")(data),
};
