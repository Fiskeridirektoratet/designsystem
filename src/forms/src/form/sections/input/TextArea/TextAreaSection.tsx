import type SectionProps from "../../types";

import TextSection from "../Text/TextSection";

const TextAreaSection = (props: SectionProps): React.JSX.Element => (
  <TextSection {...props} multiline />
);

export default TextAreaSection;
