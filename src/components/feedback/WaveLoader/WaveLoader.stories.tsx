import type { ReactElement } from "react";

import { WaveLoader } from "@fdir-react/components/feedback/WaveLoader/WaveLoader";

export default {
  title: "Feedback/WaveLoader",
  component: WaveLoader,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=20123:7811&mode=dev",
    },
  },
};

export const Default = {
  render: ({ ariaText, size }: { ariaText: string; size: "sm" | "lg" }): ReactElement => (
    <WaveLoader ariaText={ariaText} size={size} />
  ),

  args: {
    ariaText: "Laster entiteter",
    size: "sm",
  },
};
