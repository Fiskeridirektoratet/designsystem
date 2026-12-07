import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActivityLog } from "@fdir-react/components/data-presentation";
import { StatusInlineV1 } from "@fdir-react/components/data-presentation/StatusInlineV1/StatusInlineV1";
import { HelpTextBox } from "@fdir-react/components/guidance";
import { SelectOne, TextField } from "@fdir-react/components/inputs";
import { FormSummary } from "@fdir-react/components/templates";
import { sectionsArray } from "@fdir-react/components/templates/FormSummary/stories-utils";
import { OrderSmall } from "@fdir-react/icons";
import { hrefCallback } from "@fdir-react/stories/utils";
import { expect, userEvent, within } from "storybook/test";

import type { ContentpageProps, ContentpageWithTabsProps } from "./Contentpage";

import { Contentpage } from "./Contentpage";

const meta: Meta = {
  component: Contentpage,
  title: "Layout/Contentpage",
  argTypes: {
    reversePanelBackground: {
      control: false,
    },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=22590%3A9611&mode=dev",
    },
    layout: "fullscreen",
  },
  tags: ["outdated"],
} satisfies Meta<typeof Contentpage>;

export default meta;

type Story = StoryObj<typeof Contentpage>;

const summaryExample = (
  <div>
    <h1 style={{ padding: "0", margin: "0" }}>Panel A</h1>
    <span style={{ padding: "1rem" }}>
      <StatusInlineV1 content="Status" color="blue" />
    </span>
    <FormSummary sections={sectionsArray} />
  </div>
);

const lotsOfComponentsExample = (
  <div>
    <h1>Mye innhold</h1>
    <TextField label="Tekstfelt" />
    <br />
    <SelectOne
      label="SelectOne"
      options={[
        { label: "Option 1", value: "1" },
        { label: "Option 2", value: "2" },
      ]}
      name="ost"
    />
    <br />
    <HelpTextBox
      text={
        <>
          <h2>HelpTextBox</h2>
          <p>Lorem ipsum osv</p>
        </>
      }
    />
  </div>
);

const activities = [
  { id: 1, date: new Date(2023, 9, 18), what: "Sluttvedtak fattet", who: "VLFK" },
  {
    id: 2,
    date: new Date(2023, 9, 19),
    what: "Vedtak lagt til",
    who: "VLFK for Bergen kommune",
    onClick: () => {},
  },
  {
    id: 3,
    date: new Date(2023, 8, 1),
    what: "Tilleggsdokumentasjon lagt til",
    who: "Mattilsynet",
  },
  { id: 4, date: new Date(2023, 8, 5), what: "Konsekvensutredning lag til", who: "VLFK" },
  {
    id: 5,
    date: new Date(2023, 8, 27),
    what: "Sluttvedtak fattet",
    who: "VLFK for Bergen kommune",
  },
  { id: 6, date: new Date(2023, 7, 23), what: "Sluttvedtak fattet", who: "VLFK" },
  { id: 7, date: new Date(2023, 6, 14), what: "Vedtak lagt til", who: "VLFK" },
  {
    id: 8,
    date: new Date(2023, 5, 10),
    what: "Uttalelse lagt til",
    who: "SFVL",
    onClick: () => {},
  },
  {
    id: 9,
    date: new Date(2023, 5, 9),
    what: "Tilleggsdokumentasjon lagt til",
    who: "Miljødirektoratet",
  },
  {
    id: 10,
    date: new Date(2023, 10, 3),
    what: "Mottatt offentlig høring",
    who: "Bergen kommune",
    newActivity: true,
  },
  { id: 11, date: new Date(2023, 11, 1), what: "Søknad er komplett", who: "VLFK" },
  {
    id: 12,
    date: new Date(2023, 11, 2),
    what: "Søknad er innsendt",
    who: "Mowi AS",
    onClick: () => {},
  },
  {
    id: 13,
    date: new Date(2023, 11, 14),
    what: "Sluttvedtak fattet",
    who: "VLFK",
    onClick: () => {},
    newActivity: true,
  },
  {
    id: 14,
    date: new Date(2023, 3, 26),
    what: "Vedtak lagt til",
    who: "VLFK for Bergen kommune",
  },
];

const typographyExampleWithInformation = (
  <div>
    <h1>Panel B</h1>
    <p>
      Det minste panelet skal helst brukes til <b>interaksjon</b>, og det større panelet brukes til
      <b> informasjon</b>. Standarden er derfor å ha interaksjon i B (høgre), men det kan endres
      etter behov.
    </p>
    <h2>Panel størrelser</h2>
    <p>
      Størrelsen på panelene kan reverseres ved å sette <code>reversePanelSize</code> prop til true.
      Som standard er A (venstre) panelet størst og B (høgre) panelet minst. Når denne proppen blir
      satt så vil B (høgre) panelet være størst.
    </p>
    <h2>Panel bakgrunner</h2>
    <p>
      Bakgrunnsfargene kan også reverseres ved å sette <code>reversePanelBackground</code> prop til
      true. Som standard er A (venstre) panelet kvitt, og B (høgre) panelet grått.
    </p>
    <h2>Panel innhold</h2>
    <p>
      Begge panel tar ein <code>ReactNode</code> som prop. Her er det nå bare nokre typografi tagger
      for å demonstrere, men me burde bruke dette panelet til interaksjon, ikkje informasjon. I det
      større panelet er det ein <code>SummaryPage</code> komponent for å demonstrere. I stories med
      arkfaner (tabs) er det også eksempler med andre typer komponenter integrert, på forskjellige
      arkfaner.
    </p>
    <h3>Manglende innhold</h3>
    <p>
      Dersom det minste panelet ikkje har innhold, så vil den bli skjult i mobile mode. Dvs. at når
      bruker skalerer ned vinduet, så vil typisk det minste panelet ligge øverst, men når det ikkje
      har innhold vil det i stedet forsvinne heilt.
    </p>
    <ActivityLog activities={activities} />
  </div>
);

const noTabs = {
  category: "Type / Kategori",
  title: "Tittel (id)",
  description:
    "Beskrivelse av innholdssiden her. Lorem ipusm dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.",
  content: {
    a: summaryExample,
    b: typographyExampleWithInformation,
  },
};

export const Default: Story = {
  render: (args: ContentpageProps | ContentpageWithTabsProps) => <Contentpage {...args} />,
  args: {
    category: "Type / Kategori",
    title: "Tittel (id)",
    description:
      "Beskrivelse av innholdssiden her. Lorem ipusm dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.",
    content: {
      a: summaryExample,
      b: typographyExampleWithInformation,
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Assert header props
    const category = canvas.getByText(noTabs.category as string);
    await expect(category).toHaveTextContent(noTabs.category as string);
    const title = canvas.getAllByRole("heading", { level: 1 });
    await expect(title[0]).toHaveTextContent(noTabs.title);
    const desc = canvas.getByText(noTabs.description as string);
    await expect(desc).toHaveTextContent(noTabs.description as string);

    // Assert content props
    const large = canvas.getByText("Panel A");
    await expect(large).toHaveTextContent("Panel A");
    const small = canvas.getByText("Panel B");
    await expect(small).toHaveTextContent("Panel B");
  },
};

export const WithTabs: Story = {
  render: (args: ContentpageProps | ContentpageWithTabsProps) => <Contentpage {...args} />,
  args: {
    category: "Type / Kategori",
    title: "Tittel (id)",
    description:
      "Beskrivelse av innholdssiden her. Lorem ipusm dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.",
    content: [
      {
        a: summaryExample,
        b: typographyExampleWithInformation,
        key: 0,
      },
      {
        a: lotsOfComponentsExample,
        b: <div>Something</div>,
        key: 1,
      },
    ],
    tabs: [
      { key: 0, label: "Tab 0", icon: OrderSmall },
      { key: 1, label: "Tab 1", icon: OrderSmall },
    ],
    reversePanelSize: false,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Assert header props
    const category = canvas.getByText(noTabs.category as string);
    const title = canvas.getAllByRole("heading", { level: 1 });
    const desc = canvas.getByText(noTabs.description as string);
    await expect(category).toHaveTextContent(noTabs.category as string);
    await expect(title[0]).toHaveTextContent(noTabs.title);
    await expect(desc).toHaveTextContent(noTabs.description as string);

    // Assert tabs are rendered
    const tab1 = canvas.getByText("Tab 1");
    await expect(tab1).toHaveTextContent("Tab 1");

    // Assert content props
    const large = canvas.getByText("Panel A");
    const small = canvas.getByText("Panel B");
    await expect(large).toHaveTextContent("Panel A");
    await expect(small).toHaveTextContent("Panel B");

    // Switch tab and assert new content
    await userEvent.click(tab1);
    const large2 = canvas.getByText("Mye innhold");
    const small2 = canvas.getByText("Something");
    await expect(large2).toHaveTextContent("Mye innhold");
    await expect(small2).toHaveTextContent("Something");

    // Switch back for better story experience
    await userEvent.click(canvas.getByText("Tab 0"));
  },
};

export const ReversedContent: Story = {
  render: (args: ContentpageProps | ContentpageWithTabsProps) => <Contentpage {...args} />,
  args: {
    category: "Type / Kategori",
    title: "Tittel (id)",
    description:
      "Beskrivelse av innholdssiden her. Lorem ipusm dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.",
    content: {
      a: summaryExample,
      b: typographyExampleWithInformation,
    },
    reversePanelSize: true,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Assert header props
    const category = canvas.getByText(noTabs.category as string);
    await expect(category).toHaveTextContent(noTabs.category as string);
    const title = canvas.getAllByRole("heading", { level: 1 });
    await expect(title[0]).toHaveTextContent(noTabs.title);
    const desc = canvas.getByText(noTabs.description as string);
    await expect(desc).toHaveTextContent(noTabs.description as string);

    // Assert content props
    const large = canvas.getByText("Panel A");
    await expect(large).toHaveTextContent("Panel A");
    const small = canvas.getByText("Panel B");
    await expect(small).toHaveTextContent("Panel B");
  },
};

export const WithTabsAndReversedContent: Story = {
  render: (args: ContentpageProps | ContentpageWithTabsProps) => <Contentpage {...args} />,
  args: {
    category: "Type / Kategori",
    title: "Tittel (id)",
    description:
      "Beskrivelse av innholdssiden her. Lorem ipusm dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.",
    content: [
      {
        a: summaryExample,
        b: typographyExampleWithInformation,
        key: 0,
      },
      {
        a: lotsOfComponentsExample,
        b: <div>Something</div>,
        key: 1,
      },
    ],
    tabs: [
      { key: 0, label: "Tab 0", icon: OrderSmall },
      { key: 1, label: "Tab 1", icon: OrderSmall },
    ],
    reversePanelSize: true,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Assert header props
    const category = canvas.getByText(noTabs.category as string);
    const title = canvas.getAllByRole("heading", { level: 1 });
    const desc = canvas.getByText(noTabs.description as string);
    await expect(category).toHaveTextContent(noTabs.category as string);
    await expect(title[0]).toHaveTextContent(noTabs.title);
    await expect(desc).toHaveTextContent(noTabs.description as string);

    // Assert tabs are rendered
    const tab1 = canvas.getByText("Tab 1");
    await expect(tab1).toHaveTextContent("Tab 1");

    // Assert content props
    const large = canvas.getByText("Panel A");
    const small = canvas.getByText("Panel B");
    await expect(large).toHaveTextContent("Panel A");
    await expect(small).toHaveTextContent("Panel B");

    // Switch tab and assert new content
    await userEvent.click(tab1);
    const large2 = canvas.getByText("Mye innhold");
    const small2 = canvas.getByText("Something");
    await expect(large2).toHaveTextContent("Mye innhold");
    await expect(small2).toHaveTextContent("Something");

    // Switch back for better story experience
    await userEvent.click(canvas.getByText("Tab 0"));
  },
};

export const SmallSlotEmpty: Story = {
  render: (args: ContentpageProps | ContentpageWithTabsProps) => <Contentpage {...args} />,
  args: {
    category: "Type / Kategori",
    title: "Tittel (id)",
    description:
      "Beskrivelse av innholdssiden her. Lorem ipusm dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.",
    content: [
      {
        a: summaryExample,
        key: 0,
      },
      {
        a: lotsOfComponentsExample,
        key: 1,
      },
    ],
    tabs: [
      { key: 0, label: "Tab 0", icon: OrderSmall },
      { key: 1, label: "Tab 1", icon: OrderSmall },
    ],
    reversePanelSize: false,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Assert header props
    const category = canvas.getByText(noTabs.category as string);
    const title = canvas.getAllByRole("heading", { level: 1 });
    const desc = canvas.getByText(noTabs.description as string);
    await expect(category).toHaveTextContent(noTabs.category as string);
    await expect(title[0]).toHaveTextContent(noTabs.title);
    await expect(desc).toHaveTextContent(noTabs.description as string);

    // Assert tabs are rendered
    const tab1 = canvas.getByText("Tab 1");
    await expect(tab1).toHaveTextContent("Tab 1");

    // Assert content props
    const large = canvas.getByText("Panel A");
    await expect(large).toHaveTextContent("Panel A");

    // Switch tab and assert new content
    await userEvent.click(tab1);
    const large2 = canvas.getByText("Mye innhold");
    await expect(large2).toHaveTextContent("Mye innhold");

    // Switch back for better story experience
    await userEvent.click(canvas.getByText("Tab 0"));
  },
};

export const SmallSlotEmptyReversed: Story = {
  render: (args: ContentpageProps | ContentpageWithTabsProps) => <Contentpage {...args} />,
  args: {
    category: "Type / Kategori",
    title: "Tittel (id)",
    description:
      "Beskrivelse av innholdssiden her. Lorem ipusm dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.",
    content: [
      {
        b: lotsOfComponentsExample,
        key: 0,
      },
      {
        b: summaryExample,
        key: 1,
      },
    ],
    tabs: [
      { key: 0, label: "Tab 0", icon: OrderSmall },
      { key: 1, label: "Tab 1", icon: OrderSmall },
    ],
    reversePanelSize: true,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Assert header props
    const category = canvas.getByText(noTabs.category as string);
    const title = canvas.getAllByRole("heading", { level: 1 });
    const desc = canvas.getByText(noTabs.description as string);
    await expect(category).toHaveTextContent(noTabs.category as string);
    await expect(title[0]).toHaveTextContent(noTabs.title);
    await expect(desc).toHaveTextContent(noTabs.description as string);

    // Assert tabs are rendered
    const tab1 = canvas.getByText("Tab 1");
    await expect(tab1).toHaveTextContent("Tab 1");

    // Switch tab and assert new content
    await userEvent.click(tab1);
    const large2 = canvas.getByText("Panel A");
    await expect(large2).toHaveTextContent("Panel A");

    // Switch back for better story experience
    await userEvent.click(canvas.getByText("Tab 0"));
  },
};

const WithAnchorTabsArgs: ContentpageWithTabsProps = {
  category: "Tabs / Anchors",
  title: "Lenke-arkfaner",
  description:
    "Denna storyen demonstrerer korleis det er mulig å bruke contentPage med arkfaner, der kvar arkfane er ein egen HTML side (med egen URL). Dette er nødvendig for store skjembilder med mykje data per arkfane, for å kun hente datane når arkfanen lastes. Dette brukes pdd. på Min side, for detaljevisning av lokaliteter og fartøy.",
  content: [],
  tabs: [
    {
      key: 0,
      label: "Arkfane 1",
      icon: OrderSmall,
      href: "?path=/story/layout-contentpage--with-anchor-tabs-1",
    },
    {
      key: 1,
      label: "Arkfane 2",
      icon: OrderSmall,
      href: "?path=/story/layout-contentpage--with-anchor-tabs-2",
    },
    { key: 2, label: "Callback", icon: OrderSmall, href: hrefCallback },
  ],
  reversePanelSize: false,
  useAnchorTabs: true,
};

export const WithAnchorTabs1: Story = {
  render: (args: ContentpageProps | ContentpageWithTabsProps) => <Contentpage {...args} />,
  args: {
    ...WithAnchorTabsArgs,
    initialTab: 0,
    content: [
      {
        a: <p>Første arkfane</p>,
        b: <p>Litt kult</p>,
        key: 0,
      },
      { key: 1, a: null, b: null },
    ],
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("tablist")).toBeInTheDocument();
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs[0]).toHaveAttribute("aria-selected");
    await expect(tabs[1]).toHaveAttribute("aria-selected");
    await expect(tabs[0].getAttribute("aria-selected")).toBe("true");
    await expect(tabs[1].getAttribute("aria-selected")).toBe("false");
  },
};
