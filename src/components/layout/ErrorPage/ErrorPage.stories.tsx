import type { Meta, StoryObj } from "@storybook/react-vite";

import { Typography } from "@fdir-react/components/data-presentation";
import { Footer, Header } from "@fdir-react/components/templates";

import { ErrorPage, type ErrorPageProps } from "./ErrorPage";

const meta = {
  title: "layout/ErrorPage",
  component: ErrorPage,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=43523-23747&m=dev",
    },
    actions: { disable: true },
    layout: "fullscreen",
    docs: {
      canvas: { sourceState: "shown" },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <Header
          homeUri="/"
          homeUriLabel="Hjem"
          navigationItems={[]}
          userName="Fornavn Etternavn"
          logoutUri="/"
        />
        <main style={{ flexGrow: "1", width: "100%" }}>
          <Story />
        </main>
        <Footer topPadding={false} />
      </div>
    ),
  ],
} satisfies Meta<typeof ErrorPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    controls: {
      disableSaveFromUI: true,
    },
  },
  args: {
    code: 500,
    locale: "nb",
  },
  argTypes: {
    code: {
      options: [500, 403, 404, 200],
      control: {
        type: "radio",
        labels: {
          500: "Generell feil",
          403: "Ingen tilgang",
          404: "Ikke funnet",
          200: "Tomt resultat",
        },
      },
    },
    locale: {
      options: ["nb", "nn"],
      control: {
        type: "radio",
        labels: {
          nb: "Bokmål",
          nn: "Nynorsk",
        },
      },
    },
    messageIcon: {
      options: ["generic", "forbidden", "notFound", "empty"],
      control: {
        type: "radio",
      },
    },
    messageTitle: {
      control: {
        type: "text",
      },
    },
    messageBody: {
      control: {
        type: "text",
      },
    },
  },
};

export const Custom: Story = {
  args: {
    code: 410,
  },
  parameters: {
    controls: { disable: true },
  },
  render(args: ErrorPageProps) {
    const messageBody = (
      <Typography variant="body" tag="p" marginBefore="none" marginAfter="none">
        Ta gjerne kontakt på{" "}
        <a href="mailto:akva-hjelp@fiskeridir.no" target="_blank" rel="noopener noreferrer">
          akva-hjelp@fiskeridir.no
        </a>{" "}
        hvis du mener dette er feil.
      </Typography>
    );

    return <ErrorPage {...args} messageTitle="Ikke tilgjengelig" messageBody={messageBody} />;
  },
};
