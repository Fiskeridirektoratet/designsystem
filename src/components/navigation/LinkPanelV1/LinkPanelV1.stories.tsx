import type { ReactNode } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { CageSmall, Forward } from "@fdir-react/components/assets/icons/base";
import { LinkPanelV1, ListWrapper } from "@fdir-react/components/navigation";

const meta = {
  title: "navigation/LinkPanelV1",
  component: LinkPanelV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38148-16673&t=Uul46fC2kyFHW27q-4",
    },
    controls: {
      include: ["title", "description", "badge"],
    },
  },
} satisfies Meta<typeof LinkPanelV1>;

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
    icon: CageSmall,
    onClick: () => {
      alert("Klikket på selve panelet");
    },
    badge: false,
  },
  render(args: Story["args"]) {
    const href = "https://fiskeridir.no";
    const btn = {
      icon: Forward,
      onClick: () => {
        alert("Delegerer søknaden til noen som har det mindre travelt.");
      },
      ariaLabel: "Knapp for å delegere oppgaven",
    };

    const TestComponent = ({
      children,
      className,
    }: {
      children: ReactNode;
      className?: string;
    }): ReactNode => (
      <div className={className}>
        <a href={href}>{children}</a>
      </div>
    );

    return (
      <div>
        <ListWrapper listType="LinkPanel">
          <LinkPanelV1 {...args} href={href} />
          <LinkPanelV1
            {...args}
            status={{ color: "yellow", content: "Litt travelt" }}
            overlayButton={btn}
          />
          <LinkPanelV1
            {...args}
            status={{ color: "purple", content: "Med href" }}
            overlayButton={btn}
            href={href}
          />
          <LinkPanelV1
            {...args}
            status={{ color: "gray", content: "Utkast" }}
            overlayButton={btn}
            href={href}
          />
          <LinkPanelV1 {...args} status={{ color: "green", content: "God knall!" }} />
          <LinkPanelV1 {...args} status={{ content: "01.01.1970", icon: "calendar" }} />
          <LinkPanelV1
            {...args}
            title="Custom Panel Komponent"
            overlayButton={btn}
            href={href}
            PanelComponent={TestComponent}
          />
          <LinkPanelV1
            {...args}
            title="Without icon"
            upperStatus={{ color: "blue", content: "Status oppe" }}
            href={href}
            PanelComponent={TestComponent}
            icon={undefined}
          />
          <LinkPanelV1
            {...args}
            title="Org.nr With Aria-label for better accessibility"
            description={<span aria-label="Org.nr 123456789">Org.nr: 123 456 789</span>}
            href={href}
          />
        </ListWrapper>
      </div>
    );
  },
};
