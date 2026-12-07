import type { Meta, StoryObj } from "@storybook/react-vite";

import { ListPanelV1, ListWrapper } from "@fdir-react/components/navigation";
import { TruckSmall } from "@fdir-react/icons";

const meta = {
  title: "navigation/ListPanelV1",

  component: ListPanelV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38148-16720&t=Uul46fC2kyFHW27q-4",
    },
  },
} satisfies Meta<typeof ListPanelV1>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Vanlig element",
    status: {
      color: "green",
      content: "Bra status",
    },
    icon: TruckSmall,
    noMobileIcon: false,
    badge: false,
  },
  parameters: {
    controls: {
      include: ["status", "noMobileIcon", "badge"],
    },
  },
  render(args: Story["args"]) {
    const href = "https://fiskeridir.no";

    const onClick = () => {
      alert("Klikket på element!");
    };

    return (
      <div>
        <ListWrapper listType="ListPanel">
          <ListPanelV1 {...args} />
          <ListPanelV1 {...args} status={undefined} title="Element uten status" />
          <ListPanelV1
            {...args}
            status={{ content: "01.01.1970", icon: "calendar" }}
            title="Element med dato som status"
          />
          <ListPanelV1
            {...args}
            onClick={onClick}
            title="Element med onclick og ekstra lang tekst med både lorem, ipsum, og diverse buskvekster som tidligere har tilhørt Ibsen men nå har blitt overtatt av kommunen for at det skal bli relevant med to linjer og kanskje noe prikker til slutt."
            allowTwoLines
          />
          <ListPanelV1
            {...args}
            onClick={onClick}
            title="Element uten status men med onclick og ekstra lang tekst med både lorem, ipsum, og diverse buskvekster som tidligere har tilhørt Ibsen men nå har blitt overtatt av kommunen for at det skal bli relevant med to linjer og kanskje noe prikker til slutt."
            status={undefined}
            allowTwoLines
          />
          <ListPanelV1 {...args} href={href} title="Element med href" />
          <ListPanelV1
            {...args}
            onClick={onClick}
            href={href}
            title="Element med href og onclick"
          />
          <ListPanelV1
            {...args}
            chevronReplacement="33.3%"
            title="Element med prosent istedet for chevron"
          />
        </ListWrapper>
      </div>
    );
  },
};
