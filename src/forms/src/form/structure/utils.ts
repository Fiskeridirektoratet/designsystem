import type { FormSchema } from ".";
import type { Form, FormPage } from "./form";
import type {
  InputSchemaOption,
  InputOption,
  FormSectionSchema,
  FormPageSchema,
  ShowOnSummary,
  FormState,
} from "./types";

import { getObjectPath, setObjectPath } from "../../utils/objectUtils";
import { clearCurrentPageIndex, getCurrentPageIndex } from "../../utils/sessionStorage";
import {
  sectionDefaultValue,
  sectionHasValidation,
  sectionIsGenerator,
  sectionIsTemplate,
  splitTemplateNonTemplateSections,
} from "../sectionRegistry";
import { shouldRenderSection } from "../sections/utils";
import { expandDynamicPage } from "./dynamicArrayPage";
import { FormSection } from "./form";

export const defineOptions = (name: string, options: InputSchemaOption[]): InputOption[] =>
  options.map((option) => ({
    key: `${name}.${option.label}`,
    label: option.label,
    value: option.value,
    props: option.props ?? {},
    useInternationalisation: option.useInternationalisation ?? true,
    disabled: option.disabled ?? false,
  }));

export const copyFormSection = (section: FormSection): FormSection => {
  const result = Object.assign(
    Object.create(Object.getPrototypeOf(section)),
    section,
  ) as FormSection;

  result.showOn = section.showOn;

  if (section.input) {
    result.input = JSON.parse(JSON.stringify(section.input));

    if (result.input) {
      // Copy any function refs by hand
      result.input.validation = section.input.validation;
    }
  }

  if (section.sections) {
    result.sections = section.sections.map(copyFormSection);
  }

  return result as FormSection;
};

export const defineFormSections = (
  schemaSections: FormSectionSchema[],
  page: FormPage,
  showOn?: (formState: FormState, section?: FormSection) => boolean,
  showOnSummary?: ShowOnSummary,
): FormSection[] =>
  schemaSections.map((section) => new FormSection(section, page, showOn, showOnSummary));

const isObject = (value: unknown) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

type mergeTypeUnion = unknown;

// Recursive object merge
const mergeStateValues = (target: mergeTypeUnion, source: mergeTypeUnion): mergeTypeUnion => {
  if (isObject(target) && isObject(source)) {
    const targetRecord = target as Record<string, unknown>;
    const sourceRecord = source as Record<string, unknown>;
    const result = { ...targetRecord };

    for (const key of Object.keys(sourceRecord)) {
      result[key] = mergeStateValues(
        targetRecord[key] as mergeTypeUnion,
        sourceRecord[key] as mergeTypeUnion,
      );
    }

    return result;
  }
  if (Array.isArray(target) && Array.isArray(source)) {
    const length = Math.max(target.length, source.length);
    const mergedData = [];

    for (let i = 0; i < length; i += 1) {
      mergedData.push(mergeStateValues(target[i], source[i]));
    }

    return mergedData;
  }

  // Source takes precedence if we are unsure how to merge
  // Target is used instead of source if source is null/undefined

  return source === null || source === undefined ? target : source;
};

export type PersistenceFormType = Form | FormSchema;

export const useSessionPersistence = (form: PersistenceFormType): boolean =>
  typeof form === "string" || form.sessionPersister !== null;

const getFormPersistence = (form: PersistenceFormType): FormState | undefined => {
  if (!useSessionPersistence(form)) {
    return {};
  }

  return form?.sessionPersister?.getPersistedData?.(form);
};

export const setFormPersistence = async (
  form: PersistenceFormType,
  data: Record<string, unknown>,
) => {
  if (!useSessionPersistence(form)) {
    return;
  }

  void form?.sessionPersister?.setPersistedData?.(data, form);
};

export const resetFormPersistence = async (form: Form | FormSchema) => {
  if (form.allowPageIndexPersistence) {
    clearCurrentPageIndex(form.name);
  }

  if (useSessionPersistence(form)) {
    void form?.sessionPersister?.resetPersistedData?.(form);
  }
};

const addSectionDataIfVisible = (
  form: Form,
  page: FormPage,
  section: FormSection,
  data: FormState,
  result: FormState,
) => {
  const parts = section.name.split(".");
  const value = getObjectPath(data, parts, undefined);
  const visible = shouldRenderSection({ section, form, match: value, formState: data });

  if (visible) {
    setObjectPath(result, parts, value, true);

    if (section.sections) {
      section.sections.forEach((s) => {
        addSectionDataIfVisible(form, page, s, data, result);
      });
    }
  }
};

// Filter out data from fields that are hidden
export const removeHiddenSectionsData = (form: Form, data: FormState) => {
  const result = {};

  form.pages.forEach((page) => {
    page.sections.forEach((section) => {
      addSectionDataIfVisible(form, page, section, data, result);
    });
  });

  return result;
};

export const definePageDefaultValues = (
  schemaSections: FormSectionSchema[],
  page: FormPage | FormPageSchema,
  form: Form | FormSchema,
  startingValues?: FormState,
  accumulator?: FormState,
): FormState => {
  let mergedStartValuesValue: mergeTypeUnion = {};

  mergedStartValuesValue = mergeStateValues(mergedStartValuesValue, startingValues);

  const defaultValues = mergedStartValuesValue as FormState;
  const result = accumulator ?? {};

  schemaSections.forEach((section) => {
    const path = section.name.split(".");
    const sectionGenerator = sectionIsGenerator(section);
    const hasValidation = sectionHasValidation(section);
    const defaultValue = section?.input?.defaultValue ?? sectionDefaultValue(section);

    if (section.input) {
      const value = getObjectPath(defaultValues, path, undefined);

      if (sectionGenerator || hasValidation) {
        setObjectPath(result, path, value ?? defaultValue, true);
      }
    }

    if (section.sections) {
      const [templateSections, nonTemplateSections] = splitTemplateNonTemplateSections(section);

      if (sectionGenerator) {
        const sectionData = getObjectPath(result, path, defaultValue ?? [{}]) as [];

        if (!Array.isArray(sectionData)) {
          return;
        }
        const newData = [] as Array<FormState>;

        sectionData.forEach((data, index) => {
          newData[index] = {};

          definePageDefaultValues(templateSections, page, form, data, newData[index]);
        });

        setObjectPath(result, path, newData, true);
      }

      definePageDefaultValues(nonTemplateSections, page, form, defaultValues, result);
    }
  });

  return result;
};

export const defineFormDefaultValues = (
  form: Form | FormSchema,
  startingValues?: FormState,
  ignoreSessionPersistence = false,
): FormState => {
  let result = JSON.parse(JSON.stringify(startingValues ?? {}));
  const sessionPersistence = useSessionPersistence(form);

  // Check schema for default values if no accumulator is provided
  if (startingValues === undefined) {
    const formAsForm = form as Form;
    const formSchema = (formAsForm?.schema ?? form) as FormSchema;

    if (formSchema.getDefaultValues) {
      result = formSchema.getDefaultValues();
    }
  }

  // Build defaults for each page
  form.pages?.forEach((page) => {
    const sections = page.sections ?? [];

    definePageDefaultValues(sections, page, form, result, result);
  });

  // Apply any new changes from session persister
  if (sessionPersistence && !ignoreSessionPersistence) {
    const formPersistedData = getFormPersistence(form);

    result = mergeStateValues(result, formPersistedData) as FormState;
  }

  return result;
};

export const defineFormPages = (formSchema: FormSchema, formState: FormState): FormPage[] =>
  formSchema.pages?.flatMap((p) => expandDynamicPage(formSchema, p, formState)) ?? [];

export type directionValues = 1 | -1;

export const getNavigateStartingPage = (form: Form, pageIndexFallback: number): number => {
  if (form.allowPageIndexPersistence) {
    const index = getCurrentPageIndex(form.name, form.allowPageIndexPersistence);
    if (index !== null) {
      return index - 1;
    }
  }
  return pageIndexFallback;
};

// Returns the first navigatable page in the given direction
// If none is found then null is returned instead
export const findNavigatablePageIndex = (
  form: Form,
  pageIndex: number,
  direction: directionValues,
): number | null => {
  const { pages } = form;
  let targetIndex = pageIndex + direction;

  while (pages[targetIndex] && !pages[targetIndex].navigatable) {
    targetIndex += direction;
  }

  if (pages[targetIndex] === undefined) {
    return null;
  }

  return targetIndex;
};

export const prefixSectionNames = (
  prefix: string,
  sections: FormSectionSchema[],
  recursive = true,
): FormSectionSchema[] => {
  const prefixedSections = sections.map((section) => {
    const newSection = {
      ...section,
    };

    newSection.name = `${prefix}${section.name}`;

    if (recursive && newSection.sections) {
      newSection.sections = prefixSectionNames(prefix, newSection.sections, recursive);
    }

    return newSection;
  });

  return prefixedSections as FormSectionSchema[];
};

const updateTemplateSectionName = (parent: FormSection, target: FormSection, index: number) => {
  const targetSection = copyFormSection(target);
  const sections = targetSection.sections ?? ([] as FormSection[]);

  targetSection.name = `${parent.name}.${index}.${targetSection.name}`;
  targetSection.sections = sections.map((subSection) =>
    updateTemplateSectionName(parent, subSection, index),
  );

  return targetSection;
};

// Simplified version just for names
const getGeneratorSections = (section: FormSection, data: FormState): FormSection[] => {
  const sections = [] as FormSection[];
  const fields = getObjectPath(data, section.name.split("."), []) as Record<string, unknown>[];

  if (!Array.isArray(fields)) {
    return sections;
  }

  section?.sections?.forEach((s) => {
    const isTemplate = sectionIsTemplate(s);

    if (isTemplate) {
      fields.forEach((_, index) => {
        const sectionCopy = updateTemplateSectionName(section, s, index);

        sections.push(sectionCopy);
      });
    } else {
      const templateCopy = copyFormSection(s);

      sections.push(templateCopy);
    }
  });

  return sections;
};

// Naive approach for generators, does not work with nested lists
const findSectionsByName = (
  sections: FormSection[],
  name: string,
  pathPrefix = "",
  formData: FormState = {},
): FormSection[] => {
  const found = [];

  for (const section of sections) {
    let sectionName = section?.name ?? "";

    if (pathPrefix.length > 0) {
      // Figure out which index the generator wants, we only have the template
      const targetParts = name.split(".");
      const checkParts = pathPrefix.split(".");
      const index = targetParts[checkParts.length];

      sectionName = `${pathPrefix}.${index}.${sectionName}`;
    }

    if (sectionName === name) {
      found.push(section);
    }

    if (section?.sections) {
      const generator = sectionIsGenerator(section);
      const subSections = generator ? getGeneratorSections(section, formData) : section.sections;
      const subSectionFound = findSectionsByName(subSections, name, pathPrefix, formData);

      found.push(...subSectionFound);
    }
  }

  return found;
};

// First section by name
export const findSectionByName = (
  sections: FormSection[],
  name: string,
  pathPrefix = "",
  formData: FormState = {},
): FormSection | undefined => {
  const foundSections = findSectionsByName(sections, name, pathPrefix, formData);

  if (foundSections.length > 0) {
    return foundSections[0];
  }

  return undefined;
};

export const isSectionVisibleByName = (
  form: Form,
  sections: FormSection[],
  name: string,
  pathPrefix = "",
  formData: FormState = {},
): boolean => {
  const foundSections = findSectionsByName(sections, name, pathPrefix, formData);

  return foundSections.some((section) => {
    const sectionValue = getObjectPath(formData, section.name.split("."), "");
    const isShown = shouldRenderSection({
      section,
      form,
      match: sectionValue,
      formState: formData,
    });

    return isShown;
  });
};

const getSectionNames = (sections: FormSection[], data: FormState): string[] => {
  const names: string[] = [];

  sections.forEach((section) => {
    const isListGenerator = sectionIsGenerator(section);

    if (isListGenerator) {
      const generatorSections = getGeneratorSections(section, data);

      names.push(...getSectionNames(generatorSections, data));
    } else {
      names.push(section.name);

      if (section.sections) {
        names.push(...getSectionNames(section.sections, data));
      }
    }
  });

  return names;
};

export const getAllPageSectionNames = (page: FormPage, data?: FormState): string[] => {
  const sectionNames = getSectionNames(page.sections, data ?? {});

  return sectionNames;
};
