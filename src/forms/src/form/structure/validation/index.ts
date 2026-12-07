import type { Struct } from "superstruct";

import { object, array, unknown } from "superstruct";

import type { FormSectionSchema } from "..";

import {
  sectionHasValidation,
  sectionIsGenerator,
  splitTemplateNonTemplateSections,
} from "../../sectionRegistry";

function assembleValidationSchema(
  formSections: FormSectionSchema[],
  namePrefix = "",
): {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [x: string]: Struct<any, unknown>;
} {
  return formSections.reduce((acc, section) => {
    let newAcc = { ...acc } as Record<string, unknown>;

    const hasValidation = sectionHasValidation(section);
    const generator = sectionIsGenerator(section);

    if (hasValidation) {
      if (section.input) {
        // No validator, default to unknown
        if (!section.input.validation) {
          newAcc[namePrefix + section.name] = unknown();
        } else {
          newAcc[namePrefix + section.name] = section.input.validation;
        }
      }
    }

    if (section.sections) {
      const [templateSections, nonTemplateSections] = splitTemplateNonTemplateSections(section);

      if (generator) {
        const validationSchema = assembleValidationSchema(
          templateSections,
          `${namePrefix + section.name}.`,
        );
        newAcc[section.name] = array(object(validationSchema));
      }

      newAcc = { ...newAcc, ...assembleValidationSchema(nonTemplateSections) };
    }

    return newAcc;
  }, {});
}

/** Function for initiating validation schema. Runs on form init. */
function composeValidationSchema(formSections: FormSectionSchema[]): Struct<
  {
    [x: string]: string;
  },
  {
    [x: string]: Struct<string, unknown>;
  }
> {
  const validationSchema = assembleValidationSchema(formSections);
  return object(validationSchema);
}

// Interfaces / Types for validator functions
export type {
  ValidationProps,
  FileUploadValidationProps,
  FileNotUploadingValidatorProps,
  NumberValidationProps,
  ValidationResultSchema,
  EmailValidationProps,
} from "./types";

// Validator functions
export { RegexValidator } from "./regexValidators";
export {
  NumberInRangeValidator,
  IsNumberValidator,
  DateValidator,
  EmptyValueOrNumberInRangeValidator,
  DatepickerNotEmptyValidator,
  isNumber,
  parseNumber,
  numberInRange,
} from "./numberFieldValidators";
export {
  NotEmptyString,
  SpecificString,
  StringLengthValidator,
  NotEmptyStringValidator,
  NoSpecialCharacterValidator,
  NoEmojisValidator,
  EmailStringValidator,
  PhoneNumberValidator,
} from "./textFieldValidators";
export {
  SpecificOption,
  SpecificBooleanValue,
  NotEmptyArrayValidator,
  SpecificOptionValidator,
} from "./radioGroupValidators";

export { FileNotUploadingValidator, FileUploadedValidator } from "./fileUploadValidators";
export { CheckboxRequiredValidator } from "./checkboxValidators";

// Init helper for form object
export { composeValidationSchema };
