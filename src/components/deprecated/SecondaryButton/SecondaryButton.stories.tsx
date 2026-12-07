import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrderSmall } from "@fdir-react/components/assets/icons/base";

import { SecondaryButton } from "./SecondaryButton";
/**
 * `SecondaryButton` vil bli erstattet av den kommende
 * `ButtonV1`-komponenten.
 */
const meta = {
  title: "Deprecated/Secondary Button",
  component: SecondaryButton,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19497%3A13205&mode=dev",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof SecondaryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Knappen har Light styling som default.
 */

export const Light: Story = {
  args: {
    label: "Knappetekst",
    ariaProps: { "aria-label": "An Aria label" },
  },
};

/**
 * Knappen kan brukes med ikon på høyre eller venstre side eller uten tekst.
 */
export const WithIcon: Story = {
  args: {
    label: "Knappetekst",
    icon: OrderSmall,
  },
};

/**
 * Knappen har Loading status.
 */
export const Loading: Story = {
  args: {
    icon: OrderSmall,
    isLoading: true,
  },
  render(args: Story["args"]) {
    return (
      <div style={{ maxWidth: "8rem" }}>
        <SecondaryButton {...args} />
      </div>
    );
  },
};
