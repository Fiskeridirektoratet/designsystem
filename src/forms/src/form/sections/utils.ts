import type { FormSection, FormSectionSchema, FormState } from "../structure";
import type { SectionRenderProps } from "./types";

import { getObjectPath } from "../../utils/objectUtils";

export const shouldRenderSection = ({ section, formState }: SectionRenderProps): boolean => {
  if (typeof section.showOn === "function") {
    return section.showOn(formState, section);
  }

  return true;
};

export const shouldShowOnSummary = ({ section, formState }: SectionRenderProps): boolean => {
  if (typeof section.showOnSummary === "function") {
    return section.showOnSummary(formState, section);
  }
  if (typeof section.showOnSummary === "boolean") {
    return section.showOnSummary;
  }
  if (typeof section.showOn === "function") {
    return section.showOn(formState, section);
  }

  return true;
};

const sectionValueHasDiff = (sectionValue: unknown, sectionValueToCompare: unknown) => {
  if (sectionValue === null || sectionValueToCompare === null) {
    return sectionValue !== sectionValueToCompare;
  }

  if (Array.isArray(sectionValue) && Array.isArray(sectionValueToCompare)) {
    if (sectionValue.length !== sectionValueToCompare.length) {
      return true;
    }

    return sectionValue.reduce((prev, curr, index) => {
      if (prev) {
        return prev;
      }

      const matchingCompareValue = sectionValueToCompare?.[index];
      return sectionValueHasDiff(curr, matchingCompareValue);
    }, false);
  }

  if (typeof sectionValue === "object") {
    return Object.keys(sectionValue as object).reduce((prev, curr): boolean => {
      if (prev) {
        return prev;
      }

      const typedKey = curr as keyof typeof sectionValue;

      const matchingValue = sectionValue?.[typedKey];
      const matchingCompareValue = sectionValueToCompare?.[typedKey];
      return sectionValueHasDiff(matchingValue, matchingCompareValue);
    }, false);
  }

  return sectionValue !== sectionValueToCompare;
};

export const shouldSectionShowDiff = (
  section: FormSection<FormSectionSchema>,
  formState: FormState,
  formStateToCompare?: FormState,
) => {
  if (!formStateToCompare) {
    return false;
  }

  const path = section.name.split(".");
  const sectionValue = getObjectPath(formState, path, undefined);
  const sectionValueToCompare = getObjectPath(formStateToCompare ?? {}, path, undefined);

  return sectionValueHasDiff(sectionValue, sectionValueToCompare);
};
