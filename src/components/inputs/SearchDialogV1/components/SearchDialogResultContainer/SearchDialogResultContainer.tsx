import type { SearchModalResultOption } from "@fdir-react/inputs";

import type { LinkWrapperProps } from "../SearchDialogResultContainer/SearchDialogResult";

import { SearchDialogResult } from "../SearchDialogResultContainer/SearchDialogResult";

type SearchModalResultProps = {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  results?: SearchModalResultOption[];
  resultTitle?: string;
  resultRef: React.RefObject<HTMLAnchorElement | null>;
  inputFieldRef: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  noResultText?: string;
  isLoading?: boolean;
  query: string;
  linkWrapper?: React.ComponentType<LinkWrapperProps>;
};

export const SearchDialogResultContainer = ({
  results,
  resultTitle,
  resultRef,
  noResultText,
  dialogRef,
  inputFieldRef,
  isLoading,
  query,
  linkWrapper,
}: SearchModalResultProps): React.JSX.Element => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const container = event.currentTarget;
    const children = Array.from(container.children);

    const currentIndex = children.indexOf(document.activeElement as Element);

    let nextIndex = currentIndex;

    if (event.key === "ArrowDown") {
      nextIndex = Math.min(currentIndex + 1, children.length - 1);
    }

    if (event.key === "ArrowUp") {
      nextIndex = currentIndex - 1;
    }

    if (nextIndex !== currentIndex) {
      event.preventDefault();

      if (nextIndex === -1) {
        if (inputFieldRef.current) {
          inputFieldRef.current.focus();
        }
        return;
      }

      const next = children[nextIndex];

      if (next instanceof HTMLElement) {
        next.focus();
      }
    }
  };

  const showResultTitle = resultTitle && !isLoading && results && results.length !== 0;

  return (
    <div className="fdir-search-dialog-v1__result-container">
      {showResultTitle && <div className="fdir-search-dialog-v1__result-title">{resultTitle}</div>}
      <div className="fdir-search-dialog-v1__results" onKeyDown={(e) => handleKeyDown(e)}>
        <SearchDialogResult
          resultRef={resultRef}
          noResultText={noResultText}
          LinkWrapper={linkWrapper}
          query={query}
          isLoading={isLoading}
          results={results}
          dialogRef={dialogRef}
        />
      </div>
    </div>
  );
};
