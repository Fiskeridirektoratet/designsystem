import type { ComponentProps, ReactElement } from "react";

import { ListWrapper, ListPanelV1 } from "@fdir-react/components/navigation";

import type SectionProps from "../../types";

type ListPanelIcon = ComponentProps<typeof ListPanelV1>["icon"];
export const ListPanelSection = ({ section }: SectionProps): ReactElement => {
  const title = section?.input?.props?.title as string;
  const icon = section?.input?.props?.icon as ListPanelIcon;

  return (
    <ListWrapper listType={"ListPanel"}>
      <ListPanelV1 title={title} icon={icon} />
    </ListWrapper>
  );
};
