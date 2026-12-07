import type { ReactElement } from "react";

import { Loader, type LoaderProps } from "@fdir-react/components/deprecated/Loader/Loader";

export default {
  title: "Deprecated/Loader",
  component: Loader,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=20123-7811&t=MQvTZg0gpvnwlffs-4",
    },
  },
  argTypes: { size: { options: ["default", "small", "tiny"] } },
  tags: ["deprecated"],
};

export const Default = {
  render: ({
    size,
    ariaText,
    ...args
  }: {
    size: LoaderProps["size"];
    ariaText: string;
  }): ReactElement => <Loader size={size} ariaText={ariaText} {...args} />,

  args: {
    size: "default",
    ariaText: "Laster entiteter",
  },
};
