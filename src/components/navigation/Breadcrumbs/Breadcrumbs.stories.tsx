import type { BreadcrumbsProps } from "./Breadcrumbs";

import { Breadcrumbs } from "./Breadcrumbs";

export default {
  title: "Navigation/Breadcrumbs",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=8361%3A4272",
    },
  },
};

export const Default = {
  render: (args: BreadcrumbsProps) => <Breadcrumbs {...args} />,

  args: {
    title: "En tittel",
    path: [
      <a href="#" key={1}>
        Nivå 1
      </a>,
      <a href="#" key={2}>
        Nivå 2
      </a>,
      <a href="#" key={3}>
        Nivå 3
      </a>,
      <a href="#" key={4}>
        Nivå 4
      </a>,
      <a href="#" key={5}>
        Nåværende steg
      </a>,
    ],
  },
};
