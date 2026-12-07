import type { PaginationPropsOld } from "./PaginationOld";

import { PaginationOld } from "./index";

export default {
  title: "Deprecated/Pagination",
  component: PaginationOld,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=20139-7845&t=wCHfQRqKni0P6eZc-4",
    },
  },
  argTypes: {
    onPageSelectionHover: {
      action: "page",
    },
  },
  tags: ["deprecated"],
};

export const StandalonePagination = {
  args: {
    totalNumberOfElements: 200,
    pageSizes: [10, 25, 50],
  } as PaginationPropsOld,
};
