import type { NumberSectionProps } from "../Regex/RegexSectionCommon";

import { coordinatesRegexValidator } from "../../../structure/validation/numberFieldValidators";
import RegexSectionCommon from "../Regex/RegexSectionCommon";

const CoordinateSection = (props: NumberSectionProps): React.JSX.Element =>
  RegexSectionCommon({
    ...props,
    validationRegex: coordinatesRegexValidator,
  });

export default CoordinateSection;
