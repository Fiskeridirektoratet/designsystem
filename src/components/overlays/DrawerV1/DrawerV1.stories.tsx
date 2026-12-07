import { useRef } from "react";

import type { Meta } from "@storybook/react-vite";

import { ButtonV1, CallToActionButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import { Summary, SummaryRow } from "@fdir-react/components/templates";
import clsx from "clsx";

import type { DrawerV1Handle, DrawerV1Props } from "./DrawerV1.tsx";

import { DrawerV1 } from "./DrawerV1.tsx";
import { ExperimentalBlockHeader } from "./ExperimentalBlockHeader.tsx";

const meta = {
  title: "Overlays/DrawerV1",
  component: DrawerV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=45247-54212&m=dev",
    },
    layout: "fullscreen",
  },
  tags: ["experimental"],
} satisfies Meta<typeof DrawerV1>;

export default meta;

const DefaultArgs: DrawerV1Props = {
  body: (
    <>
      <Summary
        title="Header"
        rows={[
          <SummaryRow key="default-1" label="Label" detail="Detaljer" />,
          <SummaryRow key="default-2" label="Label" detail="Detaljer" />,
          <SummaryRow key="default-3" label="Label" detail="Detaljer" />,
          <SummaryRow key="default-4" label="Label" detail="Detaljer" />,
          <SummaryRow key="default-5" label="Label" detail="Detaljer" />,
          <SummaryRow key="default-6" label="Label" detail="Detaljer" />,
        ]}
      />
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          paddingTop: "1rem",
          gap: "1rem",
        }}
      >
        <CallToActionButtonV1 label="Utfør" />
        <ButtonV1 label="Avbryt" />
      </div>
    </>
  ),
  title: "Tittel",
  hideByDefault: false,
  onDrawerHide: () => {},
};

const SeveralSummariesArgs: DrawerV1Props = {
  title: "Tittel",
  hideByDefault: false,
  onDrawerHide: () => {},
  body: (
    <>
      <Typography
        variant="category"
        className={clsx("fdir-drawerV1__body-content__category-padding")}
      >
        Summary 1
      </Typography>
      <Summary
        title="Header"
        rows={[
          <SummaryRow key="summary-1-1" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-1-2" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-1-3" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-1-4" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-1-5" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-1-6" label="Label" detail="Detaljer" />,
        ]}
      />
      <div className="fdir-drawerV1--fullBleed">
        <ExperimentalBlockHeader />
      </div>
      <Typography
        variant="category"
        className={clsx("fdir-drawerV1__body-content__category-padding")}
      >
        Summary 2
      </Typography>
      <Summary
        title="Header"
        rows={[
          <SummaryRow key="summary-2-1" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-2-2" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-2-3" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-2-4" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-2-5" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-2-6" label="Label" detail="Detaljer" />,
        ]}
      />
      <div className="fdir-drawerV1--fullBleed">
        <ExperimentalBlockHeader />
      </div>
      <Typography
        variant="category"
        className={clsx("fdir-drawerV1__body-content__category-padding")}
      >
        Summary 3
      </Typography>
      <Summary
        title="Header"
        rows={[
          <SummaryRow key="summary-3-1" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-3-2" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-3-3" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-3-4" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-3-5" label="Label" detail="Detaljer" />,
          <SummaryRow key="summary-3-6" label="Label" detail="Detaljer" />,
        ]}
      />
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          paddingTop: "1rem",
          gap: "1rem",
        }}
      />
    </>
  ),
};

export const Default = {
  args: {
    ...DefaultArgs,
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38799-12400&m=dev",
    },
  },
};

export const WithBlockHeader = {
  args: {
    ...SeveralSummariesArgs,
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38799-12400&m=dev",
    },
  },
};

export const Playground = {
  args: {
    ...DefaultArgs,
  },
  argTypes: {
    title: { control: "text" },
    body: { control: "text" },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=45247-54212&m=dev",
    },
    controls: {
      exclude: ["hideByDefault", "onDrawerHide"],
    },
  },
  render: (args: DrawerV1Props) => {
    const { title, body } = args;
    const drawerRef = useRef<DrawerV1Handle>(null);

    return (
      <div
        style={{
          padding: "0.5rem",
        }}
      >
        <div>Show/hide</div>
        <p>Render component or empty fragment</p>
        <div
          style={{
            maxWidth: "392px",
            display: "flex",
            flex: "1",
            gap: "1rem",
          }}
        >
          <ButtonV1 label="Show drawer" onClick={() => drawerRef.current?.showDrawer()} />
          <ButtonV1 label="Hide drawer" onClick={() => drawerRef.current?.hideDrawer()} />
        </div>
        <br />
        <div>Open/close</div>
        <p>Expands and collapses an open drawer</p>
        <div
          style={{
            maxWidth: "392px",
            display: "flex",
            flex: "1",
            gap: "1rem",
          }}
        >
          <ButtonV1 label="Open drawer" onClick={() => drawerRef.current?.openDrawer()} />
          <ButtonV1 label="Close drawer" onClick={() => drawerRef.current?.closeDrawer()} />
        </div>
        <DrawerV1 ref={drawerRef} title={title} body={body} />
      </div>
    );
  },
};
