import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Typography,
  TypographyVariants,
  type TypographyVariantsTypes,
} from "@fdir-react/components/data-presentation/Typography";

const meta = {
  title: "Data Presentation/Typography",
  component: Typography,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=43331-45303&m=dev",
    },
  },
  argTypes: {
    variant: TypographyVariants,
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof Typography>;

const initialType: TypographyVariantsTypes = "h1";

export const Default: Story = {
  args: {
    variant: initialType,
    children: "Bruk controls for å prøve ut forskjellige varianter på denne.",
  },
};
