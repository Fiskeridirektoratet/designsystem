import type { Struct } from "superstruct";

import { refine, string, optional, any } from "superstruct";

import type {
  EmailValidationProps,
  StringLengthValidationProps,
  StringValidationProps,
  ValidationProps,
} from "./types";

import { formatMessageWithoutIntl } from "../../../utils/i18n";
import { numberInRange } from "./numberFieldValidators";

/**
 * Assert that _any_ value is given in textfield.
 * Allows custom feedback with string formating.
 */
const NotEmptyStringValidator = (props: ValidationProps): Struct<unknown, null> => {
  const { message, values } = props;
  const formattedMessage = formatMessageWithoutIntl({ message, values });
  return refine(any(), "NotEmptyStringValidator", (value: unknown) => {
    if (typeof value === "string" && value.trim().length > 0) {
      return true;
    }

    return message ? formattedMessage : "Kan ikke stå tom.";
  });
};

/**
 * Assert that a string contains (min, max) email addresses that corresponds to RFC 5322
 * Allows custom feedback with string formating.
 */
const EmailStringValidator = (props: EmailValidationProps): Struct<string | undefined, null> => {
  const { message, values, minNumEmails, maxNumEmails, required, emptyFieldMessage } = props;

  const formatedMessage = formatMessageWithoutIntl({ message, values });
  const regex =
    /^(?:[\p{L}0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[\p{L}0-9](?:[\p{L}0-9-]*[\p{L}0-9])?\.)+[\p{L}0-9](?:[\p{L}0-9-]*[\p{L}0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[\p{L}0-9-]*[\p{L}0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/u; // eslint-disable-line

  return refine(
    optional(string()),
    "EmailStringValidator",
    (value: string | undefined): boolean | string => {
      const fieldEmpty = (value?.length ?? 0) === 0;

      if (required === false && fieldEmpty) {
        return true;
      }

      const validationMessage = message ? formatedMessage : "Ikke gyldig e-postadresse";
      if (value === undefined && minNumEmails > 0) {
        return validationMessage;
      }

      if (fieldEmpty) {
        return formatMessageWithoutIntl({
          message: emptyFieldMessage ?? "",
        });
      }

      const valueStr = value as string;

      const split = valueStr
        .split(/(\s+)/)
        .map((v) => v.trim())
        .filter((v) => v !== "");

      if (split.length > maxNumEmails || split.length < minNumEmails) {
        return validationMessage;
      }

      if (split.map((v) => regex.test(v)).every((v) => v === true)) {
        return true;
      }

      return validationMessage;
    },
  );
};

const PhoneNumberValidator = (props: StringValidationProps): Struct<string, null> => {
  const { message, values, required, emptyFieldMessage } = props;
  const formatedMessage = formatMessageWithoutIntl({ message, values });

  const regexWithCountryCode = /^(?:(?:\+|00)\d{2,3} ?)\d{5,15}$/;
  const regexNorwegian = /^\d{8}$/;
  return refine(string(), "PhoneNumberValidator", (value: string): boolean | string => {
    const fieldEmpty = value.length === 0;

    if (required === false && fieldEmpty) {
      return true;
    }

    if (fieldEmpty) {
      return formatMessageWithoutIntl({
        message: emptyFieldMessage ?? "",
      });
    }

    if (!regexWithCountryCode.test(value) && !regexNorwegian.test(value)) {
      return formatedMessage;
    }

    return true;
  });
};

/**
 * Assert that input consists of X symbols between MIN and MAX.
 * Allows custom feedback with string formating, where {min} and {max} can be used without redundancy in "values" prop.
 */
const StringLengthValidator = (props: StringLengthValidationProps): Struct<string, null> => {
  const { message, values, min, max, required, emptyFieldMessage } = props;
  const formatedMessage = formatMessageWithoutIntl({
    message: message ?? "",
    values: { ...values, min, max },
  });

  return refine(string(), "StringLengthValidator", (value: string) => {
    if (numberInRange(value.length, min, max)) {
      return true;
    }

    if (required && !value) {
      return formatMessageWithoutIntl({
        message: emptyFieldMessage ?? "",
      });
    }

    return message ? formatedMessage : "Feil antall tegn.";
  });
};

/**
 * Assert that a string contains no special characters
 * Allows custom feedback with string formating.
 */
const NoSpecialCharacterValidator = (props: ValidationProps): Struct<string, null> => {
  const { message, values } = props;

  const regex = /^[a-zA-Z0-9]*$/;
  const formatedMessage = formatMessageWithoutIntl({ message, values });
  return refine(string(), "NoSpecialCharacterValidator", (value: string) => {
    if (!regex.test(value)) {
      return message ? formatedMessage : "Spesial tegn er ikke tillatt";
    }

    return true;
  });
};

/**
 * Assert that a string contains no emojis
 * Allows custom feedback with string formating.
 */
const NoEmojisValidator = (props: ValidationProps): Struct<string, null> => {
  const { message, values } = props;

  const regex = /\p{Extended_Pictographic}/u;
  const formatedMessage = formatMessageWithoutIntl({ message, values });
  return refine(string(), "NoEmojisValidator", (value: string) => {
    if (regex.test(value)) {
      return message ? formatedMessage : "Emojis er ikke tillatt";
    }

    return true;
  });
};

/**
 * @deprecated
 * Erstattet av NotEmptyStringValidator
 */
const NotEmptyString = (defaultMessage?: string) =>
  refine(string(), defaultMessage ?? "NotEmptyString", (value: string) => value.trim().length > 0);

/**
 * @deprecated
 * Erstattet av SpecificStringValidator
 */
const SpecificString =
  (defaultMessage?: string) =>
  (validStrings: string[]): Struct<string, null> =>
    refine(
      string(),
      defaultMessage ?? "SpecificString",
      (value: string): boolean => validStrings && validStrings.includes(value),
    );

export {
  StringLengthValidator,
  SpecificString,
  NotEmptyString,
  NotEmptyStringValidator,
  EmailStringValidator,
  PhoneNumberValidator,
  NoSpecialCharacterValidator,
  NoEmojisValidator,
};
