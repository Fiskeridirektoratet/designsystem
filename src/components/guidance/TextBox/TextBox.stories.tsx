import { HelpTextBox } from "./HelpTextBox";

export default {
  title: "Guidance/TextBox",
  component: HelpTextBox,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=12729%3A4638",
    },
  },
  argTypes: {
    header: { table: { disable: true } },
  },
};

export const Default = {
  args: {
    text: "Fisk inneholder Omega-3 og smaker godt.",
  },
};
