import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconWrapper } from "@fdir-react/components/assets";
import { UserSmall } from "@fdir-react/icons";
import { expect, fn, userEvent, within } from "storybook/test";

import { Header } from "./Header";

const meta: Meta<typeof Header> = {
  title: "Templates/Header",
  component: Header,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=8325%3A3795",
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

type Story = StoryObj<typeof Header>;

const testUser = "Fornavn Etternavn";
const testOrg = "Havforskningsinstituttet";
const logoutText = "Logg ut";

export const Default: Story = {
  args: {
    userName: testUser,
    homeUri: "/",
    homeUriLabel: "Til hjemmeside",
    logoutUri: "/logout",
    logoutLabel: logoutText,
    navigationItems: [
      {
        label: "Hjem",
        href: "#",
        isSelected: true,
      },
      {
        label: "Tillatelser",
        href: "#",
      },
      {
        label: "Innehavere",
        href: "#",
      },
      {
        label: "Lokaliteter",
        href: "#",
      },
      {
        label: "Ny tillatelse",
        href: "#",
        isDisabled: true,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Expect profile menu container to be visible
    await canvas.findByTestId("profile-menu-container");
    // Find user menu button (by user name)
    const userMenuButton = await canvas.findByRole("button", { name: new RegExp(testUser, "i") });
    // Click user menu button
    await userEvent.click(userMenuButton);
    // Expect user menu to be visible
    const profileMenu = await canvas.findByTestId("profile-menu");
    // Expect user menu to be visible (check for visibility of logout link)
    void expect(canvas.getAllByText("Logg ut")[0]).toBeVisible();
    // Close the menu by clicking the document to reset focus
    await userEvent.click(document.body);
    // Expect user menu to be hidden
    await expect(profileMenu).not.toBeVisible();
    // Should not contain username above profile menu without organization
    await expect(
      canvasElement.querySelector("div.fdir-profile-menu__organization-user"),
    ).toBeNull();
  },
};

export const WithOrganization: Story = {
  args: {
    ...Default.args,
    UserMenuContent: [
      {
        icon: <IconWrapper source={UserSmall} variant="dark" />,
        label: "Bytt bruker",
        href: "/profile",
      },
    ],
    organization: testOrg,
  },
  play: async ({ canvasElement }) => {
    // Should contain username above profile menu with organization
    await expect(
      canvasElement.querySelector("div.fdir-profile-menu__organization-user"),
    ).toBeInTheDocument();
  },
};

export const ManyNavigationItems: Story = {
  args: {
    ...Default.args,
    navigationItems: [
      ...(Default.args?.navigationItems || []),
      {
        label: "Kvalitetskontroll",
        href: "#",
      },
      {
        label: "Arkiv",
        href: "#",
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Checks if --mobile class is applied if navigation items is too long
    await expect(canvasElement.querySelector("header.fdir-header--mobile")).toBeInTheDocument();
    // Find menu button
    const menuButton = await canvas.findByRole("button", { name: /Meny/i });
    // Click menu button
    await userEvent.click(menuButton);
    // Expect user menu with options to be visible
    const menuOptions = await canvas.findByTestId("menu-options");
    // Check that all navigation items is included in the dropdown
    const navigationButtons = menuOptions.querySelectorAll("a.fdir-menu-options__buttons");
    await expect(navigationButtons).toHaveLength(7);
    // The first item should be selected
    await expect(navigationButtons[0]).toHaveClass("fdir-menu-options__buttons--selected");
    // Close the menu by clicking the document to reset focus
    await userEvent.click(document.body);
    // The menu should be closed
    await expect(menuOptions).not.toBeVisible();
  },
};

export const TestExternalNavigateManyNavigationItems: StoryObj<typeof Header> = {
  args: {
    userName: testUser,
    homeUri: "/",
    homeUriLabel: "Til hjemmeside",
    logoutUri: "/logout",
    logoutLabel: logoutText,
    navigationItems: [
      {
        label: "Oversikt",
        href: "/overview",
        isSelected: true,
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Tillatelser",
        href: "/licenses",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Innehavere",
        href: "/legalEntities",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Lokaliteter",
        href: "/sites",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Trafikklys",
        href: "/productionAreasStatus",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Admin",
        href: "/admin",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Ny tillatelse",
        href: "/newLicense",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Kvalitetskontroll",
        href: "/qc",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
    ],
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Checks if --mobile class is applied if navigation items is too long
    await expect(canvasElement.querySelector("header.fdir-header--mobile")).toBeInTheDocument();

    // Find menu button
    const menuButton = await canvas.findByRole("button", { name: /Meny/i });

    // Click menu button
    await userEvent.click(menuButton);

    // Expect user menu with options to be visible
    const menuOptions = await canvas.findByTestId("menu-options");

    // Check that all navigation items is included in the dropdown
    const navigationButtons = menuOptions.querySelectorAll(".fdir-menu-options__buttons");
    await expect(navigationButtons).toHaveLength(8);

    // The first item should be selected
    await expect(navigationButtons[0]).toHaveClass("fdir-menu-options__buttons--selected");

    // Click the first item and verify that callback was called
    const menuItemToClick = navigationButtons[3];
    const expectedOnNavigate = args.navigationItems[3].onNavigate;
    await expect(expectedOnNavigate).not.toHaveBeenCalled();
    await userEvent.click(menuItemToClick);
    await expect(expectedOnNavigate).toHaveBeenCalledOnce();

    // Close the menu by clicking the document to reset focus
    await userEvent.click(document.body);

    // The menu should be closed
    await expect(menuOptions).not.toBeVisible();
  },
};

export const TestExternalNavigateFewNavigationItems: StoryObj<typeof Header> = {
  args: {
    userName: testUser,
    homeUri: "/",
    homeUriLabel: "Til hjemmeside",
    logoutUri: "/logout",
    logoutLabel: logoutText,
    navigationItems: [
      {
        label: "Oversikt",
        href: "/overview",
        isSelected: true,
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Tillatelser",
        href: "/licenses",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
      {
        label: "Innehavere",
        href: "/legalEntities",
        preventDefaultNavigation: true,
        onNavigate: fn(),
      },
    ],
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Expect user menu with options to be visible
    const menuOptions = await canvas.findByTestId("menu-options");

    // Check that all navigation items is included in the dropdown
    const navigationButtons = menuOptions.querySelectorAll(".fdir-menu-options__buttons");
    await expect(navigationButtons).toHaveLength(3);

    // The first item should be selected
    await expect(navigationButtons[0]).toHaveClass("fdir-menu-options__buttons--selected");

    // Click the first item and verify that callback was called
    const menuItemToClick = navigationButtons[2];
    const expectedOnNavigate = args.navigationItems[2].onNavigate;
    await expect(expectedOnNavigate).not.toHaveBeenCalled();
    await userEvent.click(menuItemToClick);
    await expect(expectedOnNavigate).toHaveBeenCalledOnce();

    // Close the menu by clicking the document to reset focus
    await userEvent.click(document.body);

    // The menu should be closed
    await expect(menuOptions).not.toBeVisible();
  },
};
