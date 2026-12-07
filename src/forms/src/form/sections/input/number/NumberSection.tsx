import type { NumberSectionProps } from "../Regex/RegexSectionCommon";

import {
  numberRegexValidator,
  positiveNumberRegexValidator,
} from "../../../structure/validation/numberFieldValidators";
import RegexSectionCommon from "../Regex/RegexSectionCommon";

const NumberSection = (props: NumberSectionProps): React.JSX.Element => {
  const onlyPositive = props.section.input?.onlyPositive;
  return RegexSectionCommon({
    ...props,
    validationRegex: onlyPositive ? positiveNumberRegexValidator : numberRegexValidator,
    allowedValues: onlyPositive ? [] : ["-"],
    inputmode: "decimal",
  });
};

export default NumberSection;
