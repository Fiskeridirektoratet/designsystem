import type { FormSection, Form } from "../form/structure";

import { definePageDefaultValues } from "../form/structure";
import { getObjectPath, parseIntegerPart } from "./objectUtils";

// Gets data from the current array object, based on section.name
// Depth can be used to tell how many array objects up you want to go, useful for nested arrays, defaults to 1
export const getGeneratorListData = (
  data: Record<string, unknown>,
  section: FormSection,
  depth = 1,
): Record<string, unknown> => {
  const parts = section.name.split(".");
  let objectPath = [] as string[];
  let checksRemaining = depth;

  for (let i = parts.length - 1; i >= 0; i -= 1) {
    const asInteger = parseIntegerPart(parts[i]);

    if (asInteger !== undefined) {
      checksRemaining -= 1;

      if (checksRemaining === 0) {
        objectPath = parts.slice(0, i + 1);

        break;
      }
    }
  }

  return getObjectPath(data, objectPath, {}) as Record<string, unknown>;
};

export const getTemplateDefaultValues = (section: FormSection, form: Form) => {
  const props = section?.input?.props ?? {};
  const generatorSection = props?.generatorSection as FormSection;

  if (props.generatorSection) {
    const templateDefaults = definePageDefaultValues(
      generatorSection?.sections ?? [],
      section.page,
      form.schema,
      {},
    );

    return templateDefaults;
  }

  return {};
};
