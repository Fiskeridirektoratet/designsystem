import type { Struct, StructError } from "superstruct";

import { define, is, validate } from "superstruct";

import type { Form, FormPage, FormSection } from "../form/structure";
import type { ValidationResultSchema } from "../form/structure/validation";

import { isSectionVisibleByName } from "../form/structure";

export const getValidationForField = (
  form: Form,
  section: FormSection | string,
): ValidationResultSchema => {
  const { validationMessages, shownValidators } = form.formStates;
  let sectionName = "";

  if (typeof section === "string") {
    sectionName = section;
  } else {
    sectionName = section.name;
  }

  const displayValidation = shownValidators[sectionName];
  const errorMessage = displayValidation ? (validationMessages[sectionName] ?? "") : "";
  const error = displayValidation && errorMessage.length > 0;
  const validated = displayValidation && !error;

  return { displayValidation, errorMessage, error, validated };
};

// Validator uses the section names which may contain '.'
// React form hooks puts these into child objects, but we need to validate against the section name
// Flattens object paths, but keep arrays intact
const flattenValidationData = (
  data: unknown,
  delimiter = ".",
  parts: string[] = [],
  accumulator: Record<string, unknown> = {},
): Record<string, unknown> => {
  const result = accumulator;

  if (Array.isArray(data)) {
    // This covers both generators and other array setups
    result[parts.join(delimiter)] = data.map((v) => {
      // No need to handle simple types
      if (typeof v !== "object") {
        return v;
      }

      return flattenValidationData(v as Record<string, unknown>, delimiter, [], {});
    });
    data.forEach((v, i) =>
      flattenValidationData(
        v as Record<string, unknown>,
        delimiter,
        [...parts, i.toString()],
        result,
      ),
    );
  } else if (typeof data !== "object") {
    // Simple type, pass through
    result[parts.join(delimiter)] = data;
  } else {
    // Covers custom sections that stores objects as value
    result[parts.join(delimiter)] = data;

    // Handle objects recursively
    for (const [key, value] of Object.entries(data ?? {})) {
      const newParts = [...parts, key];

      flattenValidationData(value, delimiter, newParts, result);
    }
  }

  return result;
};

/** (Superstruct) Refiner struct type for injecting custom validation feedback string to user. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const UserFeedback = <T>(struct: Struct<T, any>, message: string): Struct<T, any> =>
  define("message", (value) => (is(value, struct) ? true : message));

export const validateFormPage = (
  form: Form,
  page: FormPage,
  data: Record<string, unknown>,
  ignoreNeverTypes = true,
): [boolean, Record<string, string>] => {
  const flattened = flattenValidationData(data, ".");
  const [errors] = validate(flattened, page.validationSchema);
  const invalidFields = {} as Record<string, string>;
  const shownInvalidFields = {} as Record<string, string>;
  let valid = true;

  // If there is additional custom validation logic for this page
  if (typeof page.isPageValid === "function") {
    valid = page.isPageValid(data, form, page);
  }

  if (errors) {
    Array.from((errors as StructError).failures()).forEach((failure) => {
      // Never types can come from validation data flattening putting data in too many places
      // We already control what ends up in the form state with the page schemas
      // Manually setting up validation to a never type does not seem like a realistic use case
      if (ignoreNeverTypes && failure.type === "never") {
        return;
      }

      invalidFields[failure.path.join(".")] = failure.message ?? "ValidationError";
    });

    // Do not fail fields that are not shown
    for (const [key, value] of Object.entries(invalidFields)) {
      const isShown = isSectionVisibleByName(form, page.sections, key, "", data);

      if (isShown) {
        valid = false;
        shownInvalidFields[key] = value;
      }
    }
  }

  return [valid, shownInvalidFields];
};

export const findFirstParentSection = (element: HTMLElement | null): HTMLElement | null => {
  let target = element;

  while (target) {
    if (target?.classList?.contains("fdir-forms-section")) {
      return target;
    }

    target = target.parentElement;
  }

  return null;
};

// Check if all pages besides ourself is valid
export const isSummaryPageValid = (
  _data: Record<string, unknown>,
  form?: Form,
  page?: FormPage,
) => {
  if (!form || !page) {
    return false;
  }
  const validPages = form.formStates.validPages;
  const allValid = form.pages.filter((p) => p.name !== page.name).every((p) => validPages[p.name]);
  return allValid;
};
