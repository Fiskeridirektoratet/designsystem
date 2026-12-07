import type { Struct } from "superstruct";

import { refine, string } from "superstruct";

import type { RegexValidationProps } from "./types";

import { formatMessageWithoutIntl } from "../../../utils/i18n";

const RegexValidator = (props: RegexValidationProps): Struct<string, null> => {
  const { regex, message, required, emptyFieldMessage } = props;
  const formattedMessage = formatMessageWithoutIntl({ message });

  return refine(string(), "RegexValidator", (value: string): boolean | string => {
    const fieldEmpty = value.length === 0;

    if (required === false && fieldEmpty) {
      return true;
    }

    if (fieldEmpty) {
      return formatMessageWithoutIntl({
        message: emptyFieldMessage ?? "",
      });
    }

    if (!regex.test(value)) {
      return formattedMessage;
    }

    return true;
  });
};
export { RegexValidator };
