import type { ReactElement } from "react";
import React from "react";

import { DataTable } from "@fdir-react/components/data-presentation";
import { Checkbox } from "@fdir-react/components/inputs";

import { Box, Grid, GridItem, TabViewDeprecated } from "../../../../index";

const columns = [
  {
    title: "Meldingsnummer",
    titleShortForm: "Meldingsnr.",
    selector: "id",
  },
  {
    title: "Meldingstype",
    selector: "type",
    renderIf: true,
    filterType: "checkbox",
  },
  {
    title: "Mottakere",
    selector: "recipients",
    filterType: "checkbox",
  },
  {
    title: "Sendt (UTC)",
    selector: "sentOnDate",
    filterType: "checkbox",
  },
  {
    title: "Received (UTC)",
    selector: "receivedOnDate",
  },
];

export default {
  title: "Deprecated/Tab view old",
  component: TabViewDeprecated,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=4584%3A139",
    },
    a11y: {
      disable: true,
    },
    cssresources: [
      {
        id: `layout`,
        code: `<style>
        body { background-color: lightblue; }
        .tab-view-story__heading {
          max-width: 1224px;
          margin: 0 auto;
          width: 100%;
        }
        .fdir-tab-view > nav {
          max-width: 1224px;
          margin: 0 auto;

        }
        .fdir-tab-view__content {
          max-width: 1224px;
          margin: 0 auto;
        }

        .fdir-tab-view__container {
          background-color: #e8ecf0;
        }
        </style>`,
        picked: false,
        hideCode: false,
      },
    ],
  },
  tags: ["deprecated"],
};

export const WithTabContentsInProps = () => {
  const [displayData] = React.useState([]);
  return (
    <TabViewDeprecated
      activeTabKey={1}
      tabs={[
        {
          key: 1,
          label: "Første tab",
          content: <Box title="Denne er angitt i props">Her er noe innhold</Box>,
        },
        {
          key: 2,
          label: "To seksjoner",
          content: (
            <>
              <Box title="Seksjon 1">Her er første seksjon med innhold.</Box>
              <Box title="Seksjon 2">Dette er en annen seksjon med innhold.</Box>
            </>
          ),
        },
        { key: 3, label: "Disabled", content: "", disabled: true },
        {
          key: 4,
          label: "DataTable med filter",
          content: (
            <DataTable
              columns={columns}
              rowKeySelector="id"
              data={displayData}
              onWhiteBackground={false}
            />
          ),
        },
      ]}
    />
  );
};

export const WithNavMenuAndChildren = (): ReactElement => (
  <TabViewDeprecated
    NavMenu={
      <ul>
        <li className="active">
          <a href="#">Første tab</a>
        </li>
        <li>
          <a href="#">Andre tab</a>
        </li>
      </ul>
    }
  >
    Innhold her.
  </TabViewDeprecated>
);

export const WithDataTableAndHeader = (): ReactElement => {
  const data = [
    { name: "row1", place: "place1" },
    { name: "row2", place: "place2" },
    { name: "row3", place: "place3" },
    { name: "row4", place: "place4" },
  ];

  const [displayData] = React.useState(data);

  return (
    <TabViewDeprecated
      NavMenu={
        <ul>
          <li className="active">
            <a href="#">Første tab</a>
          </li>
          <li>
            <a href="#">Andre tab</a>
          </li>
        </ul>
      }
    >
      <DataTable
        onWhiteBackground
        columns={[
          {
            title: "Name",
            selector: "name",
          },
          {
            title: "Lokasjon",
            selector: "place",
          },
        ]}
        rowKeySelector="name"
        data={displayData}
        paginationOptions={{
          mode: "default",
          initialPageSize: 10,
        }}
        headerOptions={{
          searchFunction: (searchText) => {
            alert(searchText);
          },
          onCloseSearch: () => alert("Closed search"),
          searchPlaceholder: "Søk etter Lokasjon",
          filterContent: [
            <Box key="box">
              <Grid rowGap="xs" columnGap="s" columns={3}>
                {/* First column */}
                <GridItem colStart={1} colSpan={1}>
                  <h3>Title 1</h3>
                </GridItem>

                <GridItem colStart={1} colSpan={1}>
                  <Checkbox name="name2" id="id2" value="value2" label="label" />
                </GridItem>

                {/* Second column */}
                <GridItem colStart={2} colSpan={1}>
                  <h3>Title 2</h3>
                </GridItem>
                <GridItem colStart={2} colSpan={1}>
                  <Checkbox name="name4" id="id4" value="value4" label="label" />
                </GridItem>
                <GridItem colStart={2} colSpan={1}>
                  <Checkbox name="name5" id="id5" value="value5" label="label" />
                </GridItem>

                {/* Third column */}
                <GridItem colStart={3} colSpan={1}>
                  <h3>Title 3</h3>
                </GridItem>
                <GridItem colStart={3} colSpan={1}>
                  <Checkbox name="name8" id="id8" value="value8" label="label" />
                </GridItem>
                <GridItem colStart={3} colSpan={1}>
                  <Checkbox name="name9" id="id9" value="value9" label="label" />
                </GridItem>
                <GridItem colStart={3} colSpan={1}>
                  <Checkbox name="name10" id="id10" value="value10" label="label" />
                </GridItem>
                <GridItem colStart={3} colSpan={1}>
                  <Checkbox name="name11" id="id11" value="value11" label="label" />
                </GridItem>
              </Grid>
            </Box>,
          ],
        }}
      />
    </TabViewDeprecated>
  );
};
