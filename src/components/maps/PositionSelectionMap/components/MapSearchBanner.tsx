import { useEffect } from "react";

import type { OptionOrGroup } from "@fdir-react/components/inputs/types";

import { Search } from "@fdir-react/components/inputs/Search/Search";
import { debounce } from "lodash-es";

type Props = {
  searchResults: OptionOrGroup[];
  resultSelected: (value: string | number) => void;
  onAddressSearch: (addressString: string) => void;
};

export const MapSearchBanner = ({ onAddressSearch, resultSelected, searchResults }: Props) => {
  const debouncedSearch = debounce((event) => {
    onAddressSearch(event.target.value);
  }, 300);

  useEffect(() => {
    const searchElement = document.getElementById("map-search-input");
    searchElement?.addEventListener("input", debouncedSearch);
    return () => {
      searchElement?.removeEventListener("input", debouncedSearch);
    };
  }, [debouncedSearch]);

  return (
    <div className="map-search-banner">
      <Search
        id="map-search-input"
        label="Adresse"
        renderLabel={false}
        searchOnKeyPress
        onResultSelect={resultSelected}
        searchResults={searchResults}
      />
    </div>
  );
};
