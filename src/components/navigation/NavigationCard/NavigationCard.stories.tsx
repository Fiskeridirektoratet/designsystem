import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationCard } from "./NavigationCard.tsx";

const meta = {
  title: "Navigation/NavigationCard",
  component: NavigationCard,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=36215-32052&t=pk2wxVHfYcHTfbJ1-4",
    },
  },
  args: {
    label: "Registrer kjøp av fangst",
  },
} satisfies Meta<typeof NavigationCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Standard utforming av navigation kort.
 *
 * Eksempel: https://www.figma.com/design/K5vYuORfPgNWIh8gooF0YI/Min-Side-2.0?node-id=16019-44109&node-type=frame&t=1qEP8P9dsrRQqWVx-0 */
export const Default: Story = {};
