import type SectionProps from "../../types";

const SectionTemplate = ({ subSections }: SectionProps): React.JSX.Element =>
  subSections ?? <div />;

export default SectionTemplate;
