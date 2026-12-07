import type { Struct } from "superstruct";

import { refine, string, array, boolean } from "superstruct";

import type { InputSchemaOption } from "..";
import type { RadioValidationProps } from "./types";

import { formatMessageWithoutIntl } from "../../../utils/i18n";
import { UserFeedback } from "../../../utils/validationUtils";

/**
 * RadioGroup Assertion -> Selected option is one of valid options.
 * Usable with RadioGroup sections. Not CheckboxGroup sections.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SpecificOptionValidator = (props: RadioValidationProps): Struct<string, any> => {
  const { message, values, options } = props;
  const feedback: string = formatMessageWithoutIntl({ message, values });
  const errorFeedback = message ? UserFeedback(string(), feedback) : string();

  return refine(errorFeedback, "SpecificOptionValidator", (value: string): boolean | string => {
    if (options && options.some((v) => v.value === value)) {
      return true;
    }

    return message ? feedback : "Opplevde feil";
  });
};

const NotEmptyArrayValidator = (props: RadioValidationProps): Struct<Array<unknown>, undefined> => {
  const { message, values, options } = props;
  const feedback: string = formatMessageWithoutIntl({ message, values: { ...values } });
  return refine(array(), "NotEmptyArrayValidator", (value: Array<unknown>): boolean | string => {
    if (options && value.length > 0) {
      return true;
    }

    return feedback;
  });
};

/**
 * @deprecated
 * Erstattet av SpecificOptionValidator
 */
const SpecificOption =
  (defaultMessage?: string) =>
  (validOptions: InputSchemaOption[]): Struct<string, null> =>
    refine(
      string(),
      defaultMessage ?? "SpecificOption",
      (value: string): boolean => validOptions && validOptions.some((v) => v.value === value),
    );

/**
 * @deprecated
 * Ikkje erstattet. Virker som om behovet er dekka av "SpecificOptionValidator"
 */
const SpecificBooleanValue =
  (defaultMessage?: string) =>
  (validOptions: Pick<InputSchemaOption, "value">[]): Struct<boolean, null> =>
    refine(
      boolean(),
      defaultMessage ?? "SpecificBooleanValue",
      (value: boolean): boolean => validOptions && validOptions.some((v) => v.value === value),
    );

export { NotEmptyArrayValidator, SpecificOption, SpecificBooleanValue, SpecificOptionValidator };
