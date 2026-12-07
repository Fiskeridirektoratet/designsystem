import React from "react";

import type SectionProps from "../../types";

import HelpTextBox from "./HelpTextBoxElement";

const HelpTextBoxSection = ({ section }: SectionProps): React.JSX.Element => {
  const text =
    section?.input?.props?.text && typeof section.input.props.text === "string"
      ? section.input.props.text
      : "";
  return <HelpTextBox text={text} />;
};

export default HelpTextBoxSection;
