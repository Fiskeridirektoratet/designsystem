import React from "react";

import { HelpTextBox as HelpTextBoxElement } from "@fdir-react/index";

interface HelpTextBoxProps {
  text: string;
}

const HelpTextBox = ({ text }: HelpTextBoxProps): React.JSX.Element => (
  <HelpTextBoxElement text={text} />
);

export default HelpTextBox;
