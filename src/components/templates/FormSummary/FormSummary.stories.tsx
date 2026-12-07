import { FormSummary } from "./FormSummary";
import { sectionsArray } from "./stories-utils";

export default {
  title: "Templates/FormSummary",
  component: FormSummary,
  parameters: {
    a11y: {
      disable: true,
    },
  },
};

export const Default = {
  render: () => <FormSummary sections={sectionsArray} />,

  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=21443-9631&t=wCHfQRqKni0P6eZc-4",
    },
  },
};
