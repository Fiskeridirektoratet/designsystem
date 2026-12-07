import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroup, ButtonV1, CallToActionButtonV1 } from "@fdir-react/components/buttons";
import { ActivityLog, MetaDataV1, StatusV2 } from "@fdir-react/components/data-presentation";
import { Alert } from "@fdir-react/components/feedback";
import { MetaDataGroupV1 } from "@fdir-react/components/layout";
import { Attention, ImportSmall, UploadFileSmall } from "@fdir-react/icons";

import type { RightPaneV1Props } from "./RightPaneV1";

import { RightPaneV1 } from "./RightPaneV1";

const meta = {
  title: "layout/RightPaneV1",
  component: RightPaneV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38799-12400&m=dev",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "392px", width: "100%", display: "flex", flex: "1", margin: "auto" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RightPaneV1>;

export default meta;

const DefaultArgs: RightPaneV1Props = {
  alerts: [
    <Alert icon="Attention" type="warning" title="Omstendigheter må fylles ut" key={1} />,
    <Alert icon="Attention" type="warning" title="Gjenfangst må rapporteres" key={2} />,
  ],
  title: "Rapport-ID: AR37707989",
  status: <StatusV2 type="info" label="Søknad kommunalbehandles" content="00.00.2025" />,
  metaDataGroup: (
    <MetaDataGroupV1>
      <MetaDataV1 label="Sist endret" content="15.02.2025" />
      <MetaDataV1 label="Sist endert av" content="Olav O. Olavsson" />
      <MetaDataV1 label="Meir meta" content="data" />
    </MetaDataGroupV1>
  ),
  buttonGroup: (
    <ButtonGroup>
      <ButtonV1 label="Første valg i knappelisten" icon={UploadFileSmall} />
      <ButtonV1 label="Siste valg i knappelisten" icon={ImportSmall} />
      <ButtonV1 negative label="Første valg i knappelisten" icon={Attention} />
    </ButtonGroup>
  ),
  callToActionButton: <CallToActionButtonV1 disabled label="Fullfør rømmingsmeldingen" />,
  activityLog: (
    <ActivityLog
      activities={[
        {
          id: 1,
          date: new Date(2023, 9, 23),
          what: "Siste aktivitet",
          newActivity: true,
          onClick: () => {},
          who: "Den som utfører",
        },
        {
          id: 2,
          date: new Date(2023, 9, 22),
          newActivity: true,
          what: "Aktivitet som er en knapp og har mye lengre tekst enn de andre aktivitetene",
          onClick: () => {},
          who: "Den som utfører",
        },
        {
          id: 3,
          date: new Date(2023, 9, 21),
          newActivity: true,
          what: "Aktivitet som har mye lengre tekst enn de andre aktivitetene",
          who: "Den som utfører",
        },
        { id: 4, date: new Date(2023, 9, 20), what: "Aktivitet 2", who: "Den som utfører" },
        { id: 5, date: new Date(2023, 9, 19), what: "Første aktivitet", who: "Den som utfører" },
      ]}
    />
  ),
};

type ShowArgs = {
  showAlerts: boolean;
  showTitle: boolean;
  showButtonGroup: boolean;
  showStatus: boolean;
  showMetaDataGroup: boolean;
  showCallToActionButton: boolean;
  showActivityLog: boolean;
};

type RightPaneStoryArgs = RightPaneV1Props & ShowArgs;

export const Default: StoryObj<RightPaneStoryArgs> = {
  args: {
    ...DefaultArgs,
    showAlerts: true,
    showTitle: true,
    showButtonGroup: true,
    showStatus: true,
    showMetaDataGroup: true,
    showCallToActionButton: true,
    showActivityLog: true,
  },
  argTypes: {
    showAlerts: { control: "boolean" },
    showTitle: { control: "boolean" },
    showButtonGroup: { control: "boolean" },
    showStatus: { control: "boolean" },
    showMetaDataGroup: { control: "boolean" },
    showCallToActionButton: { control: "boolean" },
    showActivityLog: { control: "boolean" },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38799-12400&m=dev",
    },
  },
  render: (args) => {
    const {
      alerts,
      title,
      status,
      buttonGroup,
      metaDataGroup,
      callToActionButton,
      activityLog,
      showAlerts,
      showTitle,
      showButtonGroup,
      showStatus,
      showMetaDataGroup,
      showCallToActionButton,
      showActivityLog,
    } = args;

    return (
      <RightPaneV1
        alerts={showAlerts ? alerts : undefined}
        title={showTitle ? title : undefined}
        status={showStatus ? status : undefined}
        buttonGroup={showButtonGroup ? buttonGroup : undefined}
        metaDataGroup={showMetaDataGroup ? metaDataGroup : undefined}
        callToActionButton={showCallToActionButton ? callToActionButton : undefined}
        activityLog={showActivityLog ? activityLog : undefined}
      />
    );
  },
};
