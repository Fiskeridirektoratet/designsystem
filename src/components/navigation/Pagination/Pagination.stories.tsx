import { useState } from "react";

import type { PaginationProps } from "@fdir-react/components/navigation";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Pagination } from "@fdir-react/components/navigation";

const meta: Meta = {
  title: "Navigation/Pagination",
  component: Pagination,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=20139-7845&mode=dev",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  render: (args: PaginationProps) => {
    const [currentPage, setCurrentPage] = useState(1);
    const handlePageChange = (page: number) => {
      setCurrentPage(page);
    };

    return (
      <div style={{ maxWidth: "40rem" }}>
        <Pagination {...args} pageNr={currentPage} onPageChange={handlePageChange} />
      </div>
    );
  },

  args: {
    pageSize: 18,
    mobilePageSize: 9,
    totalItems: 366,
  },
};

export const Years: Story = {
  render: (args: PaginationProps) => {
    const [currentPage, setCurrentPage] = useState(2000);
    const handlePageChange = (page: number) => {
      setCurrentPage(page);
    };

    return (
      <div style={{ maxWidth: "40rem" }}>
        <Pagination {...args} pageNr={currentPage} onPageChange={handlePageChange} />
      </div>
    );
  },

  args: {
    pagesArray: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010],
    pageSize: 18,
    mobilePageSize: 9,
    totalItems: 366,
  },
};
