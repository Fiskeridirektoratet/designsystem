import type { NumberSectionProps } from "../Regex/RegexSectionCommon";

import { digitsRegexValidator } from "../../../structure/validation/numberFieldValidators";
import RegexSectionCommon from "../Regex/RegexSectionCommon";

const DigitsSection = (props: NumberSectionProps): React.JSX.Element =>
  RegexSectionCommon({
    ...props,
    validationRegex: digitsRegexValidator,
    allowedValues: [],
    inputmode: "numeric",
  });

export default DigitsSection;
