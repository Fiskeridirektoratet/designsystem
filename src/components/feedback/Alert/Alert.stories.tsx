import { Alert, type AlertProps } from "./Alert";

export default {
  title: "Feedback/Alert",
  component: Alert,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=20810-10626&t=MQvTZg0gpvnwlffs-4",
    },
    layout: "centered",
  },
};

type AlertStoryArgs = AlertProps & {
  text: string;
};

export const Default = {
  render: (args: AlertStoryArgs) => <Alert {...args}>{args.text}</Alert>,

  args: {
    title: "Vellykket handling",
    icon: "Check",
    type: "success",
    text: "Skjema er sendt inn",
  },
};
