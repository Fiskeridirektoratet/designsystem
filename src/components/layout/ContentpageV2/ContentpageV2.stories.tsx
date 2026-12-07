import type { Meta, StoryObj } from "@storybook/react-vite";

import { Typography } from "@fdir-react/components/data-presentation";
import * as DataTableStories from "@fdir-react/components/data-presentation/DataTable/DataTable.stories";
import * as DropdownFilterStories from "@fdir-react/components/inputs/DropdownSystem/DropdownSystem.stories";
import * as SearchStories from "@fdir-react/components/inputs/Search/Search.stories";
import * as RightPaneStories from "@fdir-react/components/layout/RightPaneV1/RightPaneV1.stories";
import * as LinkPanelStories from "@fdir-react/components/navigation/LinkPanelV1/LinkPanelV1.stories";
import * as SummaryStories from "@fdir-react/components/templates/Summary/Summary.stories";
import { composeStories } from "@storybook/react-vite";

import { ContentpageV2 } from "./ContentpageV2";

const meta: Meta<typeof ContentpageV2> = {
  title: "Layout/ContentpageV2",
  component: ContentpageV2,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["experimental"],
};

export default meta;

type Story = StoryObj<typeof ContentpageV2>;

const { Default: SummaryStory } = composeStories(SummaryStories);
const { Default: RightPaneStory } = composeStories(RightPaneStories);
const { Default: DataTableStory } = composeStories(DataTableStories);
const { Default: LinkPanelStory } = composeStories(LinkPanelStories);
const { Default: SearchStory } = composeStories(SearchStories);
const { Default: FilterStory } = composeStories(DropdownFilterStories);

export const TwoColumn: Story = {
  args: {
    title: "Two column layout",
    category: "Category",
    description: "This is a description of the page.",
    layout: {
      template: "two-column",
      content: {
        a: (
          <>
            <SummaryStory />
          </>
        ),
        b: <RightPaneStory />,
      },
    },
  },
};

export const Overview: Story = {
  args: {
    title: "Overview layout",
    category: "Category",
    description: "This is a description of the page.",
    layout: {
      template: "overview",
      content: {
        a: <SearchStory />,
        b: (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                alignContent: "center",
                padding: "20px",
              }}
            >
              <Typography>Viser 12 søknader </Typography>
              <FilterStory />
            </div>
            <LinkPanelStory />
          </>
        ),
      },
    },
  },
};

export const SingleColumn: Story = {
  args: {
    title: "Single column layout",
    category: "Category",
    description: "This is a description of the page.",
    layout: {
      template: "single-column",
      content: {
        main: <DataTableStory />,
      },
    },
  },
};

export const WithTabs: Story = {
  args: {
    title: "Side-header i H1 - obligatorisk",
    category: "Category",
    breadcrumb: { linkLabel: "Tilbake Til", href: "" },
    description:
      "Introduksjon eller forklarende tekst til følgende skjema skrives her. Ennå usikker på om dette er noe vi burde kreve eller om det blir for strengt.",
    caseworker: "Ola Nordmann",
    tabs: [
      {
        tab: { label: "First tab", key: 0 },
        layout: {
          template: "two-column",
          content: {
            a: <SummaryStory />,
            b: <RightPaneStory />,
          },
        },
      },
      {
        tab: { label: "Second tab", key: 1 },
        layout: {
          template: "single-column",
          content: {
            main: <DataTableStory />,
          },
        },
      },
    ],
  },
};

export const DetailExceptionOperationalPlan: Story = {
  args: {
    title: "Custom template for Operational plan",
    category: "Category",
    tabs: [
      {
        tab: { label: "First tab", key: 0 },
        layout: {
          template: "detail-exception-operational-plan",
          content: {
            header: (
              <div style={{ backgroundColor: "lightgray", height: "100px", padding: "1rem" }}>
                First tab header content. Ignore resused content below. This section is the
                difference from the two column template
              </div>
            ),
            a: <SummaryStory />,
            b: <RightPaneStory />,
          },
        },
      },
      {
        tab: { label: "Second tab", key: 1 },
        layout: {
          template: "detail-exception-operational-plan",
          content: {
            a: <DataTableStory />,
            b: <RightPaneStory />,
          },
        },
      },
    ],
  },
};
