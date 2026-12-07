import { is, validate } from "superstruct";
import { describe, expect, it } from "vitest";

import type { FormPageSchema, FormSectionSchema } from ".";

import {
  composeValidationSchema,
  NotEmptyString,
  SpecificOption,
  SpecificString,
} from "./validation";

const incidentLocationOptions = [
  { label: "I merd", value: "I merd" },
  { label: "På fartøy", value: "På fartøy" },
  { label: "I kar", value: "I kar" },
  { label: "I transportsystem", value: "I transportsystem" },
  { label: "I tankbil", value: "I tankbil" },
  { label: "Annen lokasjon", value: "Annen lokasjon" },
];

const suspicionTriggerOptions = [
  { label: "Avvik under inspeksjon av not/anlegg", value: "Avvik under inspeksjon av not/anlegg" },
  { label: "Avvik under arbeidsoperasjon", value: "Avvik under arbeidsoperasjon" },
  { label: "Avvik etter uvær", value: "Avvik etter uvær" },
  { label: "Avvik under daglig drift", value: "Avvik under daglig drift" },
  { label: "Varsling fra andre", value: "Varsling fra andre" },
  { label: "Villfisk/sel/hval i anlegget", value: "Villfisk/sel/hval i anlegget" },
  { label: "Oppdrettsfisk i overvåkningsgarn", value: "Oppdrettsfisk i overvåkningsgarn" },
  { label: "Annet", value: "Annet" },
];

const suspsicionTriggerOptionValues = suspicionTriggerOptions.map((v) => v.value);

const escapeReasons = [
  { label: "Test 1", value: "Test 1" },
  { label: "Test 2", value: "Test 2" },
  { label: "Test 3", value: "Test 3" },
  { label: "Annet", value: "Annet" },
];

const first: FormPageSchema = {
  name: "locationAndSuspicion",
  title: "Lokasjon og slikt",
  sections: [
    {
      name: "incidentLocation",
      title: "Hvor skjedde hendelsen?",
      input: {
        type: "radio",
        options: incidentLocationOptions,
        validation: SpecificOption()(incidentLocationOptions),
      },
    },
    {
      name: "suspicionTrigger",
      title: "Hva utløste mistanke om rømming?",
      input: {
        type: "radio",
        options: suspicionTriggerOptions,
        validation: NotEmptyString(),
      },
    },
    {
      name: "other",
      title: "Annet",
      input: {
        type: "radio",
        options: suspicionTriggerOptions,
        validation: SpecificString()(suspsicionTriggerOptionValues),
      },
    },
  ],
};

const showIfEscapeCausesIsAnnet = (formState: Record<string, unknown>) => {
  const { escapeCauses } = formState;
  return escapeCauses === "Annet";
};

const second: FormPageSchema = {
  name: "escapeCauses",
  title: "Grunner til at ting gikk åt skogur.",
  sections: [
    {
      name: "escapeCauses",
      title: "Grunnene",
      input: {
        type: "radio",
        options: escapeReasons,
        validation: NotEmptyString(),
      },
      sections: [
        {
          name: "otherEscapeCause",
          title: "Annet objekt",
          showOn: showIfEscapeCausesIsAnnet,
          input: {
            type: "text",
            options: [{ label: "Annet objekt", value: "Annet objekt" }],
            validation: SpecificOption()([{ label: "Annet objekt", value: "Annet objekt" }]),
          },
        },
      ],
    },
  ],
};

describe("Custom refinement NotEmptyString()", () => {
  it("Validates schema successfully", () => {
    const validationSchema = composeValidationSchema(first.sections as FormSectionSchema[]);
    const formInput = {
      incidentLocation: "I merd",
      suspicionTrigger: "det luktet rart",
      other: "Annet",
    };

    expect(is(formInput, validationSchema)).toEqual(true);
  });

  it("Indicates error on empty string", () => {
    const validationSchema = composeValidationSchema(first.sections as FormSectionSchema[]);
    const formInput = {
      incidentLocation: "I merd",
      suspicionTrigger: "",
      other: "Annet",
    };

    expect(is(formInput, validationSchema)).toEqual(false);
    const [validationResult] = validate(formInput, validationSchema);
    expect(validationResult?.refinement).toEqual("NotEmptyString");
  });

  it("Indicates error on missing value", () => {
    const validationSchema = composeValidationSchema(first.sections as FormSectionSchema[]);
    const formInput = {
      incidentLocation: "I merd",
      other: "Annet",
    };

    const [validationResult] = validate(formInput, validationSchema);
    expect(validationResult).not.toBeNull();
    expect(validationResult?.key).toEqual("suspicionTrigger");
  });
});

describe("Custom refinement SpecificString()", () => {
  it("Indicates error on wrong string", () => {
    const validationSchema = composeValidationSchema(first.sections as FormSectionSchema[]);
    const formInput = {
      incidentLocation: "I merd",
      other: "nicht valid",
      suspicionTrigger: "det luktet rart",
    };

    const [validationResult] = validate(formInput, validationSchema);
    expect(validationResult).not.toBeNull();
    expect(validationResult?.key).toEqual("other");
    expect(validationResult?.refinement).toEqual("SpecificString");
  });
});

describe("Custom refinement SpecificOption()", () => {
  it("Indicates error on wrong option", () => {
    const validationSchema = composeValidationSchema(first.sections as FormSectionSchema[]);
    const formInput = {
      incidentLocation: "nicht valid",
      suspicionTrigger: "det luktet rart",
      other: "Annet",
    };

    const [validationResult] = validate(formInput, validationSchema);
    expect(validationResult).not.toBeNull();
    expect(validationResult?.key).toEqual("incidentLocation");
    expect(validationResult?.refinement).toEqual("SpecificOption");
  });
});

describe("Nested form", () => {
  it("Handles nested sections", () => {
    const validationSchema = composeValidationSchema(second.sections as FormSectionSchema[]);

    const formInput = {
      escapeCauses: "Annet",
      otherEscapeCause: "det luktet rart",
    };

    const [validationResult] = validate(formInput, validationSchema);
    expect(validationResult).not.toBeNull();
    expect(validationResult?.key).toEqual("otherEscapeCause");
    expect(validationResult?.refinement).toEqual("SpecificOption");
  });
});
