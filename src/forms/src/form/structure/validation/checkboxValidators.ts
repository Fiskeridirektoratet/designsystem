import type { Struct } from "superstruct";

import { refine, boolean } from "superstruct";

import type { CheckboxValidationProps } from "./types";

import { formatMessageWithoutIntl } from "../../../utils/i18n";

export const CheckboxRequiredValidator = (
  props: CheckboxValidationProps,
): Struct<boolean, null> => {
  const { message, values, invert } = props;
  const formatedMessage = formatMessageWithoutIntl({ message, values });

  const conditionCallback = (value: boolean): boolean => {
    const isInverted = !!invert;
    const isSelected = !!value;

    if (isInverted && isSelected) {
      return false;
    }
    if (!isInverted && !isSelected) {
      return false;
    }

    return true;
  };

  return refine(boolean(), "CheckboxRequiredValidator", (value: boolean): boolean | string => {
    if (conditionCallback(value)) {
      return true;
    }

    return message ? formatedMessage : "Kan ikke stå tom.";
  });
};
