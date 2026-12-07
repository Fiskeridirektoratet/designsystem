import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect, userEvent, within } from "storybook/test";

import { HeaderInternal } from "./HeaderInternal";

const meta: Meta<typeof HeaderInternal> = {
  title: "Templates/HeaderInternal",
  component: HeaderInternal,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=8325-3795&node-type=FRAME&t=NuaaWj3yNJMLwyTi-0",
    },
    layout: "fullscreen",
    docs: {
      story: {
        height: "300px",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof HeaderInternal>;

const testUser = "Fornavn Etternavn";
const logoutText = "Logg ut";

export const Default: Story = {
  args: {
    label: "Ekstrakvote",
    userName: testUser,
    homeUri: "/",
    homeUriLabel: "Til hjemmeside",
    logoutUri: "/logout",
    logoutLabel: logoutText,
    navigationItems: [
      {
        label: "Forskning",
        href: "#",
        key: "1",
      },
      {
        label: "Læring",
        href: "#",
        key: "2",
      },
    ],
  },
};

const assertNormalUse = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement);

  await expect(canvas.getByText("Ekstrakvote")).toBeInTheDocument();
  await expect(canvas.getByRole("img", { name: /Fiskeridirektoratet/i })).toBeInTheDocument();

  const user = userEvent.setup();
  const dropdownButton = canvas.getByRole("button", { name: "Åpne dropdown meny" });
  await expect(dropdownButton).toBeInTheDocument();
  await user.click(dropdownButton);
  const menu = canvas.getByRole("list", { name: /dropdown meny/i });
  const items = within(menu).getAllByRole("listitem");
  await expect(items[0]).toHaveTextContent("Forskning");
  await expect(items[1]).toHaveTextContent("Læring");
  await expect(canvas.getByText("Fornavn Etternavn")).toBeInTheDocument();
  await expect(canvas.getByRole("link", { name: /logg ut/i })).toBeInTheDocument();
};

export const ANormalUsecase: Story = {
  args: {
    ...Default.args,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await assertNormalUse(canvasElement);

    // Check if navigation links are visible
    const headerLinks = canvas.getByRole("navigation", { name: /navigeringslenker/i });
    await expect(within(headerLinks).getByRole("link", { name: /forskning/i })).toBeInTheDocument();
    await expect(within(headerLinks).getByRole("link", { name: /læring/i })).toBeInTheDocument();
  },
};

export const WithSearch: Story = {
  args: {
    ...Default.args,
    // eslint-disable-next-line no-console
    onSearchClick: () => console.log("Search button is clicked"),
  },
  parameters: {
    ...meta.parameters,
    docs: {
      disable: true,
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await assertNormalUse(canvasElement);

    await expect(canvas.getByRole("button", { name: /søk/i })).toBeInTheDocument();
  },
};

export const ManyNavigationItems: Story = {
  args: {
    ...ANormalUsecase.args,
    navigationItems: [
      ...(ANormalUsecase.args?.navigationItems || []),
      {
        label: "Undervisning",
        href: "#",
        key: "3",
      },
      {
        label: "Agn",
        href: "#",
        key: "4",
      },
      {
        label: "Historikk",
        href: "#",
        key: "5",
      },
      {
        label: "Kvalitetskontroll",
        href: "#",
        key: "6",
      },
      {
        label: "Arkiv",
        href: "#",
        key: "7",
      },
      {
        label: "Rapportering",
        href: "#",
        key: "8",
      },
      {
        label: "Fartøy",
        href: "#",
        key: "9",
      },
      {
        label: "Fangst",
        href: "#",
        key: "10",
      },
      {
        label: "Fisker",
        href: "#",
        key: "11",
      },
      {
        label: "Kvote",
        href: "#",
        key: "12",
      },
      {
        label: "Akvakultur",
        href: "#",
        key: "13",
      },
    ],
  },
  parameters: {
    ...meta.parameters,
    docs: {
      disable: true,
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await assertNormalUse(canvasElement);

    const menu = canvas.getByRole("list", { name: /dropdown meny/i });
    const items = within(menu).getAllByRole("listitem");
    await expect(items).toHaveLength(13);

    await expect(
      canvas.queryByRole("navigation", { name: /navigeringslenker/i }),
    ).not.toBeInTheDocument();
  },
};

export const CompactHeader: Story = {
  args: {
    ...ANormalUsecase.args,
    isCompact: true,
  },
  parameters: {
    ...meta.parameters,
    docs: {
      disable: true,
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await assertNormalUse(canvasElement);

    await expect(
      canvas.queryByRole("navigation", { name: /navigeringslenker/i }),
    ).not.toBeInTheDocument();
  },
};

export const CompactNoNavigationItems: Story = {
  args: {
    label: "Ekstrakvote",
    userName: testUser,
    homeUri: "/",
    homeUriLabel: "Til hjemmeside",
    logoutUri: "/logout",
    logoutLabel: logoutText,
    navigationItems: [],
    isCompact: true,
  },
  parameters: {
    ...meta.parameters,
    docs: {
      disable: true,
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Ekstrakvote")).toBeInTheDocument();
    await expect(canvas.getByRole("img", { name: /Fiskeridirektoratet/i })).toBeInTheDocument();

    const user = userEvent.setup();
    const dropdownButton = canvas.getByRole("button", { name: "Åpne dropdown meny" });
    await expect(dropdownButton).toBeInTheDocument();
    await user.click(dropdownButton);
    await expect(canvas.queryByRole("list", { name: /dropdown meny/i })).not.toBeInTheDocument();
    await expect(canvas.getByText("Fornavn Etternavn")).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: /logg ut/i })).toBeInTheDocument();
    await expect(
      canvas.queryByRole("navigation", { name: /navigeringslenker/i }),
    ).not.toBeInTheDocument();
  },
};
