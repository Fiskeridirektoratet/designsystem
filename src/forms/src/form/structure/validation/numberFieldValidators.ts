import type { Struct } from "superstruct";

import { refine, string, nullable } from "superstruct";

import type { DatePickerValidationProps, DateValidatorProps, NumberValidationProps } from "./types";

import { formatMessageWithoutIntl } from "../../../utils/i18n";

/** Type assertion helper */
const isNumber = (value: unknown): boolean => !Number.isNaN(value) && typeof value === "number";

/** Helper for asserting that number does not include decimals  */
const hasDecimals = (value: number) => value % 1 !== 0;

const digitsRegexValidator = /^\d*$/;
const numberRegexValidator = /^-?(0|[1-9]\d*)(|[,.]\d*)$/;
const positiveNumberRegexValidator = /^(0|[1-9]\d*)(|[,.]\d*)$/;
const integerRegexValidator = /^-?(0|[1-9]\d*)$/;
const positiveIntegerRegexValidator = /^(0|[1-9]\d*)$/;
const coordinatesRegexValidator = /^\d{1,2}(?:\s\d{0,2}(?:[,.]\d{0,3})?)?$/;

/** Returns the parsed number if possible, otherwise null */
const parseNumber = (value: unknown): number | null => {
  if (typeof value === "number") {
    return value;
  }

  if (typeof value !== "string") {
    return null;
  }

  // We allow commas in "number" inputs. Which means we have to parse it back to dots (.) for simplicity sake
  const stringValue = value.replace(",", ".");

  // Make sure the input is a number with no trailing/leading spaces
  if (!numberRegexValidator.test(stringValue)) {
    return null;
  }

  return Number(stringValue);
};

/** Returns the parsed date if possible, otherwise null */
const parseDate = (value: unknown): Date | null => {
  if (typeof value === "object") {
    return value as Date;
  }

  if (typeof value === "string" || typeof value === "number") {
    return new Date(value);
  }

  return null;
};

/**
 * Null/undefined can be used to specify "no limit"
 * For example minimum=0 and maximum=null means it expects the number to be larger than 0
 * Same can be done for maximums:
 * For example minium=null and maximum=0 means it expects number to be less than or equal to 0
 */
const numberInRange = (
  value: unknown,
  minimum?: number | null,
  maximum?: number | null,
  round?: boolean,
): boolean => {
  const number = parseNumber(value);
  let condition = false;

  if (isNumber(number)) {
    condition =
      (minimum === undefined || minimum === null || (number as number) >= minimum) &&
      (maximum === undefined || maximum === null || (number as number) <= maximum);
    if (round) {
      condition = condition && (number as number) % 1 === 0;
    }
  }

  return condition;
};

/**
 * Null/undefined can be used to specify "no limit".
 * Ensure the date is less than or equal to the maximum, or greater than or equal to the minimum.
 */
const dateInRange = (value: unknown, minimum?: Date | null, maximum?: Date | null): boolean => {
  const date = parseDate(value);
  let condition = false;

  if (date !== null) {
    condition =
      (minimum === undefined || minimum === null || date >= minimum) &&
      (maximum === undefined || maximum === null || date <= maximum);
  }

  return condition;
};

/**
 * Asserts that inputed value is either empty or a number between min and max.
 * Optionally only assert true if rounded.
 * Allows custom messages with custom arguments.
 * The first two arguments of a message will always be "min" and "max". Argument 3+ will use "values".
 */
const EmptyValueOrNumberInRangeValidator = (props: NumberValidationProps): Struct<string, null> => {
  const { message, values, min, max, disableDecimals } = props;
  const feedback: string = formatMessageWithoutIntl({
    message,
    values: { min, max, ...values },
  });

  return refine(
    string(),
    "EmptyValueOrNumberInRangeValidator",
    (value: string): boolean | string => {
      if (value.length === 0) {
        return true;
      }

      if (!numberInRange(value, min, max, disableDecimals)) {
        return feedback;
      }

      return true;
    },
  );
};

const DatepickerNotEmptyValidator = (
  props: DatePickerValidationProps,
): Struct<string | null, null> =>
  refine(
    nullable(string()),
    "DatepickerNotEmptyValidator",
    (value: string | null): boolean | string => {
      const { message } = props;
      if (value) {
        return true;
      }

      return message;
    },
  );

/**
 * Asserts that inputed value is a number between min and max.
 * Optionally only assert true if rounded.
 * Allows custom messages with custom arguments.
 * The first two arguments of a message will always be "min" and "max". Argument 3+ will use "values".
 */
const NumberInRangeValidator = (props: NumberValidationProps): Struct<string, null> => {
  const { message, values, min, max, disableDecimals, required, emptyFieldMessage } = props;
  const feedback: string = formatMessageWithoutIntl({
    message,
    values: { min, max, ...values },
  });

  return refine(string(), "NumberInRangeValidator", (value: string): boolean | string => {
    if (required && value.length <= 0) {
      return formatMessageWithoutIntl({
        message: emptyFieldMessage ?? "",
      });
    }

    if (numberInRange(value, min, max, disableDecimals)) {
      return true;
    }

    return feedback;
  });
};

/**
 * Asserts that inputed value is a date between min and max.
 * Allows custom messages with custom arguments.
 */
const DateValidator = (props: DateValidatorProps): Struct<string, null> => {
  const { message, values, min, max, required, emptyFieldMessage } = props;
  const feedback: string = formatMessageWithoutIntl({
    message,
    values: { min, max, ...values },
  });

  return refine(string(), "DateValidator", (value: string): boolean | string => {
    if (required && value.length <= 0) {
      return formatMessageWithoutIntl({
        message: emptyFieldMessage ?? "",
      });
    }

    if (dateInRange(value, min, max)) {
      return true;
    }

    return feedback;
  });
};

/**
 * Assert that given input is parseable to number type.
 * Optionally disable floatingpoints.
 * @param props
 * @returns
 */
const IsNumberValidator = (props: NumberValidationProps): Struct<string, null> => {
  const { message, values, disableDecimals } = props;
  const feedback: string = formatMessageWithoutIntl({
    message,
    values: { ...values },
  });

  return refine(string(), "IsNumberValidator", (value: string) => {
    const validationMessage = message ? feedback : "Forventet tall, fikk noe annet";
    const num = parseNumber(value);
    const isNum = num !== null && !Number.isNaN(num);
    const isFloat = hasDecimals(num as number);

    if (isNum && disableDecimals && isFloat) {
      return validationMessage;
    }
    if (isNum) {
      return true;
    }
    return validationMessage;
  });
};

export {
  NumberInRangeValidator,
  EmptyValueOrNumberInRangeValidator,
  IsNumberValidator,
  DatepickerNotEmptyValidator,
  DateValidator,
  isNumber,
  numberInRange,
  parseNumber,
  digitsRegexValidator,
  numberRegexValidator,
  positiveNumberRegexValidator,
  integerRegexValidator,
  positiveIntegerRegexValidator,
  coordinatesRegexValidator,
};
