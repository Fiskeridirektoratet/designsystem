import { Separator } from "@fdir-react/index";

import type SectionProps from "../../types";

import { formatSectionTitle } from "../../../../utils/i18n";

const SeparatorSection = ({ section, form }: SectionProps): React.JSX.Element => (
  <Separator
    level="h3"
    title={formatSectionTitle(form, section)}
    className="fdir-typography-margin-end--medium"
    titleClassName="fdir-two-col__col-right-row"
  />
);

export default SeparatorSection;
