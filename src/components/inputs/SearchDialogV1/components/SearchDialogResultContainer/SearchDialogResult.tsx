import type { SearchModalResultOption } from "@fdir-react/inputs";

import { getTextWithHighlightedSearchTerm } from "@fdir-react/helpers";

import { NoResult } from "../NoResult/NoResult";
import { ResultLoader } from "../ResultLoader/ResultLoader";

export type LinkWrapperProps = {
  to: string;
  label: string;
  children: React.ReactNode;
  onClick: () => void;
  ref?: React.RefObject<HTMLAnchorElement | null>;
  className?: string | undefined;
};

type SearchModalResultProps = {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  results?: SearchModalResultOption[];
  resultRef: React.RefObject<HTMLAnchorElement | null>;
  noResultText?: string;
  isLoading?: boolean;
  query: string;
  LinkWrapper?: React.ComponentType<LinkWrapperProps>;
};

export const SearchDialogResult = ({
  results,
  resultRef,
  noResultText,
  dialogRef,
  isLoading,
  query,
  LinkWrapper,
}: SearchModalResultProps): React.JSX.Element => {
  if (isLoading) {
    return <ResultLoader />;
  }

  if (!results || results?.length === 0) {
    return <NoResult query={query} noResultText={noResultText} />;
  }

  if (!results) {
    return <></>;
  }

  if (LinkWrapper) {
    return (
      <>
        {results?.map(({ to, label }, index) => (
          <LinkWrapper
            ref={index === 0 ? resultRef : undefined}
            onClick={() => dialogRef.current?.close()}
            key={label}
            to={to}
            label={label}
            className="fdir-search-dialog-v1__single-result"
          >
            {getTextWithHighlightedSearchTerm(label, query, {
              highLightClassName: "fdir-typography--highlight",
              minHighlightLength: 0,
              customTag: "mark",
            })}
          </LinkWrapper>
        ))}
      </>
    );
  }

  return (
    <>
      {results?.map(({ to, label }, index) => {
        return (
          <a
            ref={index === 0 ? resultRef : undefined}
            onClick={() => dialogRef.current?.close()}
            key={label}
            href={to}
            className="fdir-search-dialog-v1__single-result"
          >
            {getTextWithHighlightedSearchTerm(label, query, {
              highLightClassName: "fdir-typography--highlight",
              minHighlightLength: 0,
              customTag: "mark",
            })}
          </a>
        );
      })}
    </>
  );
};
