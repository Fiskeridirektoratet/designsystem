import { useRef, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { HeaderInternal } from "@fdir-react/index";

import type { SearchDialogV1Props, SearchModalResultOption } from "./SearchDialogV1";

import { SearchDialogV1 } from "./SearchDialogV1";

const meta: Meta<typeof SearchDialogV1> = {
  title: "Inputs/SearchDialogV1",
  component: SearchDialogV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=45247-53269",
    },
  },
  args: {
    isLoading: undefined,
    onValueChange: undefined,
    onClose: undefined,
    results: undefined,
  },
} satisfies Meta<typeof SearchDialogV1>;

const standardOptions: SearchModalResultOption[] = [
  { to: "/narnia", label: "Verdi" },
  { to: "/elfarma", label: "Sau" },
  { to: "/kolir", label: "Merkevare" },
  { to: "/mianar", label: "Ostehorn" },
  { to: "/sarof", label: "Horn med ost i" },
  { to: "/shosh", label: "ting med ost og andre ting" },
];

const lastSearched: SearchModalResultOption[] = [
  { to: "/narnia", label: "Verdi" },
  { to: "/elfarma", label: "Sau" },
];

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onValueChange(_value) {},
    results: standardOptions,
  },
  render: (_args: SearchDialogV1Props) => {
    const [query, setQuery] = useState("");
    const results = standardOptions.filter((o) => {
      if (!query || query.length < 2) {
        return false;
      }
      return o.label.toLowerCase().includes(query.toLowerCase());
    });
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
      <>
        <HeaderInternal
          onSearchClick={() => {
            if (dialogRef.current) {
              dialogRef.current?.showModal();
            }
          }}
          label=""
          homeUri=""
          homeUriLabel=""
          logoutUri=""
          navigationItems={[]}
        />
        <SearchDialogV1
          results={query ? results : lastSearched}
          resultTitle={query ? undefined : "Dine nyeste søk"}
          dialogRef={dialogRef}
          onValueChange={(value) => {
            setQuery(value);
          }}
          onClose={() => setQuery("")}
        />
      </>
    );
  },
};
