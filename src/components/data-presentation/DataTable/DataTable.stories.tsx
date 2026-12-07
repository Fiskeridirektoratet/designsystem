import { useEffect, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { DataTable, type DataTableColumn } from "./DataTable";

const NUMBER_OF_COLUMNS = 20;

type ColumnKey = `column${number}`;

type NamePlace = {
  name: string;
  place: string;
} & Record<ColumnKey, string>;

const meta = {
  title: "Data Presentation/DataTable",
  component: DataTable,
} satisfies Meta<typeof DataTable>;

export default meta;

type Story = StoryObj<typeof DataTable<NamePlace>>;

const columnsWithoutFooter: DataTableColumn<NamePlace>[] = [
  {
    title: "Name",
    selector: "name",
  },
  {
    title: "Place",
    selector: "place",
  },
];

const manyColumnsWithFooter: DataTableColumn<NamePlace>[] = Array.from(
  { length: NUMBER_OF_COLUMNS },
  (_, index): DataTableColumn<NamePlace> => {
    const isNameColumn = index % 2 === 0;
    const selector = `column${index}` as ColumnKey;

    return {
      title: isNameColumn ? `Name ${index + 1}` : `Place ${index + 1}`,
      selector,
      footer: () => (index === 0 ? "Sum" : "1000"),
    };
  },
);

function generateData(elements: number): NamePlace[] {
  return Array.from({ length: elements }, (_, index) => {
    const number = index + 1;
    const place = number % 7 === 0 ? "Unknown" : `${number}sville`;

    const columns = Object.fromEntries(
      Array.from({ length: NUMBER_OF_COLUMNS }, (_, columnIndex) => [
        `column${columnIndex}`,
        columnIndex % 2 === 0 ? `Person ${number}` : place,
      ]),
    ) as Record<ColumnKey, string>;

    return {
      name: `Person ${number}`,
      place,
      ...columns,
    };
  });
}

const data = generateData(15);
const apiData = generateData(1340);

function getDataByPageNumberAndPageSize(inData: NamePlace[], pageNumber: number, pageSize: number) {
  const start = (pageNumber - 1) * pageSize;
  const end = start + pageSize;

  return inData.slice(start, end);
}

async function paginationQueryFunction(
  pageToQuery: number,
  numberOfElementsToQuery: number,
): Promise<NamePlace[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return getDataByPageNumberAndPageSize(apiData, pageToQuery, numberOfElementsToQuery);
}

export const Default = () => {
  const [selectedRowName, setSelectedRowName] = useState<string | null>(null);

  return (
    <DataTable
      columns={manyColumnsWithFooter}
      rowKeySelector="name"
      compact={false}
      data={data}
      rowIsClickable={(row) => row.place !== "Unknown"}
      onRowClick={(row) => setSelectedRowName(row.name)}
      rowIsSelected={(row) => row.name === selectedRowName}
    />
  );
};

export const APIPagination: Story = {
  args: {
    columns: columnsWithoutFooter,
    rowKeySelector: "name",
    data: getDataByPageNumberAndPageSize(apiData, 1, 10),
    paginationOptions: {
      mode: "API",
      initialPageSize: 10,
      totalNumberOfElements: apiData.length,
      queryFunction: paginationQueryFunction,
    },
  },
};

const useDummyDataHook = (currentPageNumber: number, pageSize: number) => {
  const [data, setData] = useState<NamePlace[]>([]);
  const [totalNumberOfPages, setTotalNumberOfPages] = useState(0);

  useEffect(() => {
    setData(getDataByPageNumberAndPageSize(apiData, currentPageNumber, pageSize));
    setTotalNumberOfPages(1340 / pageSize);
  }, [currentPageNumber, pageSize]);

  return { data, totalNumberOfPages, totalNumberOfElements: 1340 };
};

export const ManualPagination: Story = {
  render: (args) => {
    const [currentPageNumber, setCurrentPageNumber] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const { data, totalNumberOfElements, totalNumberOfPages } = useDummyDataHook(
      currentPageNumber,
      pageSize,
    );

    const onPageOrSizeChange = (pageSize: number, newPage: number) => {
      setPageSize(pageSize);
      setCurrentPageNumber(newPage);
    };

    return (
      <DataTable
        {...args}
        data={data ?? []}
        paginationOptions={{
          mode: "manual",
          currentPageNumber,
          pageSize,
          totalNumberOfPages,
          totalNumberOfElements,
          onPageChange: onPageOrSizeChange,
          onPageSizeChange: onPageOrSizeChange,
        }}
      />
    );
  },
  args: {
    columns: columnsWithoutFooter,
    rowKeySelector: "name",
    data: getDataByPageNumberAndPageSize(apiData, 1, 10),
  },
};
