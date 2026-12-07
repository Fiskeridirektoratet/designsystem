import type { ReactElement } from "react";

import type { HelpTextBoxProps } from "@fdir-react/components/guidance";

import { NoticeTextBox } from "./NoticeTextBox";

export default {
  title: "Deprecated/NoticeTextBox",
  component: NoticeTextBox,
  tags: ["deprecated"],
};

const renderContent = (args: HelpTextBoxProps): ReactElement => (
  <>
    <p>NoticeTextBox</p>
    <NoticeTextBox {...args} />
  </>
);

export const Paragraphs = {
  render: (args: HelpTextBoxProps): ReactElement => renderContent(args),

  args: {
    text:
      "Fisk inneholder Omega-3 og smaker godt. \n\nNoen ganger er ikke det nok til å overtale ungdommen." +
      " Da må man få dem til å tro at fisk er kult. En måte å lure dem med logikk kan være å informere om at det finnes fisk både på nordpolen og sørpolen." +
      " \n\n Logikken er som følger: \nDer er det kaldt, og derfor må fiskene være kjølige (cool -> kul).",
  },
};
