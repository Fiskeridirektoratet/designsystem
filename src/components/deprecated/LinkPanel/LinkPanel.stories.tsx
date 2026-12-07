import type { Meta, StoryObj } from "@storybook/react-vite";

import { Cage, CageSmall } from "@fdir-react/components/assets/icons/base";
import { LinkPanel } from "@fdir-react/components/deprecated";
import { ListWrapper } from "@fdir-react/components/navigation";

const meta = {
  title: "Deprecated/LinkPanel",
  component: LinkPanel,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=24175%3A11833&mode=dev",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof LinkPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Panel med ikon, status og aktivitetsindikator.
 * Ved bruk av ikon må man sette både <code>icon</code> og <code>iconSmall</code> for å få riktig ikon på mobilvisning.
 */

export const Default: Story = {
  args: {
    title: "Leikvangbukte Landkrabbe (20883 320232323)",
    description: "Akvakultursøknad",
    icon: Cage,
    iconSmall: CageSmall,
    badge: true,
    status: "Under behandling",
  },
  render(args: Story["args"]) {
    return (
      <div style={{ maxWidth: "63.5rem" }}>
        <ListWrapper listType="LinkPanel">
          <LinkPanel {...args} />
          <LinkPanel {...args} />
          <LinkPanel {...args} />
        </ListWrapper>
      </div>
    );
  },
};

/**
 * Panel uten ikon og status. <code>description</code> gir <strong>fet</strong> tekst til Org.nr, mens <code>descriptionDetail</code>
 * gir normal tekst.
 */

export const OnlyTitleAndDescription: Story = {
  args: {
    title: "Nordlaks Oppdrett AS",
    description: "Org.nr.",
    descriptionDetail: "01548 184 48568",
  },
  render(args: Story["args"]) {
    return (
      <div style={{ maxWidth: "63.5rem" }}>
        <ListWrapper listType="LinkPanel">
          <LinkPanel {...args} />
          <LinkPanel {...args} />
          <LinkPanel {...args} />
        </ListWrapper>
      </div>
    );
  },
};
