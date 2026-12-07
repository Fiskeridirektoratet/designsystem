import type { Meta, StoryObj } from "@storybook/react-vite";

import { ArrowLeft } from "@fdir-react/components/assets/icons/base";
import { action } from "storybook/actions";

import { BackButton as BackButtonComponent } from "./BackButton";
import { ForwardButton as ForwardButtonComponent } from "./ForwardButton";
import { NextButton } from "./NextButton";
import { PreviousButton } from "./PreviousButton";
import { TextButton } from "./TextButton";

/**
 * `TextButton` (og dens derivater) vil bli erstattet av den kommende
 * `SecondaryButton`-komponenten.
 */
const meta = {
  title: "Deprecated/TextButton",
  component: TextButton,
  argTypes: {
    type: {
      options: ["button", "reset", "submit"],
    },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=7512%3A3&t=srzL8QF14rX4Cs3R-4",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof TextButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * @deprecated
 * Mest brukt som ein byggekloss for andre knapp-typer.
 */
export const Default: Story = {
  args: {
    label: "Tilbake til forrige side",
    onClick: action("onClick"),
    icon: <ArrowLeft primaryColor="blue" />,
    iconPlacement: "left",
  },
};

export const BackButton = {
  component: BackButtonComponent,
  render: () => <BackButtonComponent label="Tilbake" />,
};

export const ForwardButton = {
  component: ForwardButtonComponent,
  render: () => <ForwardButtonComponent label="Neste" />,
};

export const NextButtonStory = {
  component: NextButton,
  render: () => <NextButton />,
};

export const PreviousButtonStory = {
  component: PreviousButton,
  render: () => <PreviousButton />,
};
