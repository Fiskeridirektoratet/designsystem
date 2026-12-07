import { action } from "storybook/actions";

import type { FormState, FormPageSchema, FormSchema } from "../../form/structure";

import { getObjectPath } from "../../utils/objectUtils";

const selectOneOptions = [
  { label: "Ja", value: "YES" },
  { label: "Nei", value: "NO" },
];

const otherFacilitiesOptions = [
  { label: "Fryser", value: "freezer" },
  { label: "Kaiplass for gjestebåter", value: "landing" },
  { label: "Sløyebenk", value: "guttingBench" },
  { label: "Vekt", value: "weight" },
];

const showOnOption =
  (key: string, value: string): ((data: FormState) => boolean) =>
  (data: FormState) => {
    const parts = key.split(".");
    const formValue = getObjectPath(data, parts, undefined);
    return formValue === value;
  };

const showRemoveLocationButton = (formState: FormState): boolean => {
  const storages = getObjectPath(formState, ["locations"], undefined) as unknown[] | undefined;
  return (storages?.length ?? 0) > 1;
};

import { register as registerLocationBlockHeader } from "./CustomSectionBlockHeader";

registerLocationBlockHeader();

const page: FormPageSchema = {
  title: "Søknadsopplysninger",
  name: "SingleColumnFormTitle",
  sections: [
    {
      name: "Hjelptekst",
      input: {
        type: "helpTextBox",
        props: {
          text: "Noe nyttig informasjon her.",
        },
      },
    },
    {
      name: "Navn",
      title: "Navn",
      input: {
        type: "text",
      },
    },
    {
      name: "selectOneShowOn",
      title: "Ja eller nei?",
      input: {
        type: "selectOne",
        options: selectOneOptions,
      },
    },
    {
      name: "Hjelptekst ja",
      showOn: showOnOption("selectOneShowOn", "YES"),
      input: {
        type: "helpTextBox",
        props: {
          text: "Du svarte ja",
        },
      },
    },
    {
      name: "Hjelptekst nei",
      showOn: showOnOption("selectOneShowOn", "NO"),
      input: {
        type: "helpTextBox",
        props: {
          text: "Du svarte nei",
        },
      },
    },
    {
      name: "locations",
      input: {
        type: "sectionList",
      },
      sections: [
        {
          name: "template",
          input: {
            type: "template",
          },
          noBox: true,
          sections: [
            {
              name: "storage-block",
              input: {
                type: "storage-block-header",
              },
            },
            {
              name: "locationName",
              title: "Navn på lokasjonen",
              input: {
                type: "text",
              },
            },
            {
              name: "Beskriv hendelse",
              title: "Beskriv hendelse",
              input: {
                type: "textArea",
                props: {
                  placeholder: "Beskriv [...]",
                },
              },
            },
            {
              name: "delete-vessel",
              showOn: showRemoveLocationButton,
              input: {
                type: "removeListItem",
                props: {
                  label: "Fjern lokasjonen",
                },
              },
            },
          ],
        },
        {
          name: "empty-header",
          title: "",
          input: {
            type: "block-header",
          },
        },
        {
          name: "helpText",
          input: {
            type: "helpTextBox",
            props: {
              text: "Du må oppgi alle lokasjoner",
            },
          },
        },
        {
          name: "addListItem",
          input: {
            type: "addListItem",
            props: {
              label: "Legg til lokasjon",
            },
          },
        },
      ],
    },
    {
      name: "separator1",
      input: {
        type: "block-header",
        props: {
          text: "Informasjon",
        },
      },
    },
    {
      name: "Fasiliteter",
      title: "Fasiliteter",
      input: {
        type: "checkboxGroup",
        options: otherFacilitiesOptions,
      },
    },
    {
      name: "separator2",
      input: {
        type: "block-header",
        props: {
          text: "Kontaktopplysninger",
        },
      },
    },
    {
      name: "Phone",
      title: "Telefon",
      input: {
        type: "integer",
        props: {
          maxCharacters: 256,
          type: "tel",
          autoComplete: "tel-local",
        },
      },
    },
    {
      name: "Email",
      title: "Epost",
      input: {
        type: "text",
        props: {
          maxCharacters: 256,
          type: "email",
          autoComplete: "email",
        },
      },
    },
    {
      name: "Confirmation",
      input: {
        type: "consent",
        props: {
          description:
            "Jeg har fullmakt fra eier av annet fartøy til å registrere samfiske etter torsk, hyse og sei nord for 62°N.",
          checkboxLabel: "Jeg bekrefter at jeg har fullmakt",
        },
      },
    },
  ],
};

export const singleColumnSchema: FormSchema = {
  name: "SingleColumnExample",
  category: "FD-1004",
  title: "Simple Single Column Example",
  description: "SingleColumForm",
  pages: [page],
  useInternationalization: false,
  useSessionStorage: false,
  onSubmit: (data: unknown) => action("Form submitted")(data),
};
