import type { ReactElement, ReactNode } from "react";
import { useState } from "react";

import type { ListItemProps } from "@fdir-react/components/deprecated/List/types";

import { IconWrapper } from "@fdir-react/components/assets";
import { Briefcase } from "@fdir-react/components/assets/icons/base/deprecated";
import { PrimaryButton, StatusPill } from "@fdir-react/components/deprecated";
import { PaginationOld } from "@fdir-react/components/deprecated/Pagination";
import {
  Search,
  ChevronRight,
  Filter,
  ChevronRightSmall,
  ChevronDownSmall,
} from "@fdir-react/icons";
import { action } from "storybook/actions";

import { ForwardButton } from "../TextButton";
import { CollapsableListItem } from "./CollapsableListItem";
import { List } from "./List";
import { ListItem } from "./ListItem";
import { ListItemFooterButtons } from "./ListItemFooterButtons";

/**
 * Alle underliggende `List`-komponenter vil bli erstattet av den kommende
 * `LinkPanel`-komponenten.
 */
export default {
  title: "Deprecated/List",
  component: List,
  argTypes: {
    onHover: {
      action: "page",
    },
  },
  tags: ["deprecated"],
};

const date = new Date();

export const WithItems = (): ReactNode => (
  <List>
    <ListItem
      key="first-click"
      title="Første element med click"
      description="Søk nå!"
      displayIcon={<IconWrapper source={Search} />}
      actionIcon={<IconWrapper source={ChevronRightSmall} />}
      onClick={action("Søk click")}
    />
    <ListItem
      key="second-link"
      title="Andre element med link"
      displayIcon={<IconWrapper source={Briefcase} />}
      actionIcon={<IconWrapper source={ChevronRightSmall} />}
      href="#"
    />
    <CollapsableListItem
      title="Super sweeet title"
      description="Mundane monday"
      actionIcon={<IconWrapper source={ChevronRightSmall} />}
      expandedActionIcon={<IconWrapper source={ChevronDownSmall} />}
    >
      <div>
        children div
        <div>
          <p>please be correct indentation</p>
          <br />
          <br />
          after some line breaks
        </div>
        <div style={{ display: "flex" }}>
          some text
          <button style={{ marginLeft: "auto" }}>Right button</button>
        </div>
      </div>
    </CollapsableListItem>
    <ListItem
      key="third-click"
      title="Tredje element med click"
      description="Beskrivelse"
      displayIcon={<IconWrapper source={Filter} />}
      onClick={action("Filter click")}
    />
    <ListItem
      key="fourth-link"
      title="Fjerde element med link"
      description="Dette er en lang beskrivende tekst"
      href="#"
      external
    />
    <ListItemFooterButtons
      title="The Chemical Brothers"
      description="Galvanize"
      leftButton={<ForwardButton label="On this button?" underlined />}
      righButton={<PrimaryButton label="Or this?" />}
    />
    <ListItem
      title="List item med extra content"
      displayIcon={<IconWrapper source={Search} />}
      description="Dette er en lang beskrivende tekst"
      href="#"
      actionIcon={<IconWrapper source={ChevronRight} />}
      extraContent={<StatusPill color="purple" content={date} />}
    />
    <ListItem
      title="List item med extra content uten icon"
      description="Dette er en lang beskrivende tekst"
      href="#"
      extraContent={<StatusPill color="purple" content={date} />}
    />
  </List>
);

export const WithPagination = (): ReactNode => {
  const [initialItems] = useState([
    <ListItem
      key="first-click"
      title="Første element med click"
      description="Søk nå!"
      displayIcon={<IconWrapper source={Search} />}
      actionIcon={<IconWrapper source={ChevronRightSmall} />}
      onClick={action("Søk click")}
    />,
    <ListItem
      key="second-link"
      title="Andre element med link"
      displayIcon={<IconWrapper source={Briefcase} />}
      actionIcon={<IconWrapper source={ChevronRightSmall} />}
      href="#"
    />,
    <ListItem
      key="third-click"
      title="Tredje element med click"
      description="Beskrivelse"
      displayIcon={<IconWrapper source={Filter} />}
      onClick={action("Filter click")}
    />,
    <ListItem
      key="fourth-link"
      title="Fjerde element med link"
      description="Dette er en lang beskrivende tekst"
      href="#"
      external
    />,
  ]);
  const [initialPage] = useState(1);
  const [initialPageSize] = useState(1);
  const [items, setItems] = useState<ReactElement<ListItemProps>[]>(
    initialItems.slice(0, initialPageSize),
  );
  return (
    <>
      <List>{items}</List>
      <PaginationOld
        totalNumberOfElements={initialItems.length}
        pageSizes={[1, 2, 3, 4]}
        pageNr={initialPage}
        initialPageSize={initialPageSize}
        onPageChange={(pageSize: number, pageNumber: number) =>
          setItems(
            initialItems.slice(
              pageNumber === 1 ? pageNumber - 1 : (pageNumber - 1) * pageSize,
              pageNumber * pageSize,
            ),
          )
        }
        onPageSizeChange={(pageSize: number, pageNumber: number) =>
          setItems(
            initialItems.slice(
              pageNumber === 1 ? pageNumber - 1 : (pageNumber - 1) * pageSize,
              pageNumber * pageSize,
            ),
          )
        }
      />
    </>
  );
};
