import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonV1 } from "@fdir-react/components/buttons";

import type { QuickFilterProps } from "./QuickFilterV1";

import { CollectionCategory } from "./CollectionCategory";
import { QuickFilterV1 } from "./QuickFilterV1";

const meta: Meta = {
  component: QuickFilterV1,
  title: "Inputs/QuickFilterV1",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=39449-22707&node-type=section&t=vUnwHz9VGJMS3Oml-0",
    },
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof QuickFilterV1>;

export const Default: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=39449-22718&node-type=section&m=dev",
    },
  },
  args: {
    label: "Alle arkiverte saker",
  },
  render: (args: QuickFilterProps) => (
    <div style={{ display: "flex", gap: "1em", width: "432px" }}>
      <QuickFilterV1 {...args}>
        <ButtonV1 label="Akvakultursøknader" />
        <ButtonV1 label="Biomasserapporter" />
        <ButtonV1 label="Miljørapporter" />
        <ButtonV1 label="Prisoppgaver" />
        <ButtonV1 label="Rømmingsmeldinger" />
        <ButtonV1 label="Kvotesamarbeid" />
      </QuickFilterV1>
    </div>
  ),
};

export const OnlyCollapsableCategory: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=41010-23885&node-type=frame&m=dev",
    },
    controls: {
      include: ["label"],
    },
  },
  args: {
    label: "Alle arkiverte saker",
  },
  render: (args: QuickFilterProps) => (
    <div style={{ display: "flex", gap: "1em", width: "432px" }}>
      <QuickFilterV1 {...args}>
        <CollectionCategory label="Akvakultur">
          <ButtonV1 label="Akvakultursøknader" />
          <ButtonV1 label="Driftsplansøknad" />
          <ButtonV1 label="Noe annet" />
          <ButtonV1 label="noe mer" />
        </CollectionCategory>
        <CollectionCategory label="Yrkesfiske">
          <ButtonV1 label="Miljørapporter" />
          <ButtonV1 label="Prisoppgaver" />
        </CollectionCategory>
        <CollectionCategory label="Turistfiske">
          <ButtonV1 label="Rømmingsmeldinger" />
          <ButtonV1 label="Kvotesamarbeid" />
        </CollectionCategory>
        <CollectionCategory label="Fritidsfiske">
          <ButtonV1 label="Rømmingsmeldinger" />
          <ButtonV1 label="Kvotesamarbeid" />
        </CollectionCategory>
      </QuickFilterV1>
    </div>
  ),
};
