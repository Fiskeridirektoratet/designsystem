import { useEffect, useState } from "react";

import { Search } from "@fdir-react/components/inputs";
import { Box, Grid, GridItem } from "@fdir-react/components/layout";

export interface SearchContentProps {
  searchFunction?: (searchText: string) => void;
  searchPlaceholder?: string;
  searchOnKeypress?: boolean;
}
export function SearchContent({
  searchFunction,
  searchPlaceholder,
  searchOnKeypress,
}: SearchContentProps) {
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    if (searchFunction) {
      searchFunction(searchText);
    }
  }, [searchText, searchFunction]);

  return (
    <Box color="transparent">
      <Grid>
        <GridItem justifySelf="center">
          <Search
            label={searchPlaceholder}
            searchOnKeyPress={searchOnKeypress}
            onSearch={(text) => {
              setSearchText(text);
            }}
            usesExternalResultDisplay
          />
        </GridItem>
      </Grid>
    </Box>
  );
}
