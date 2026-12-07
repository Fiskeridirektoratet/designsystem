import type { NumberSectionProps } from "../Regex/RegexSectionCommon";

import {
  integerRegexValidator,
  positiveIntegerRegexValidator,
} from "../../../structure/validation/numberFieldValidators";
import RegexSectionCommon from "../Regex/RegexSectionCommon";

const IntegerSection = (props: NumberSectionProps): React.JSX.Element => {
  const onlyPositive = props.section.input?.onlyPositive;
  return RegexSectionCommon({
    ...props,
    validationRegex: onlyPositive ? positiveIntegerRegexValidator : integerRegexValidator,
    allowedValues: onlyPositive ? [] : ["-"],
    inputmode: "numeric",
  });
};

export default IntegerSection;
