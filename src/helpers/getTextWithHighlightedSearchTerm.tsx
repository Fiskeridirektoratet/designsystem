import React from "react";

/**
 * Highlights the search term within the given text.
 *
 * @param text The text to search within.
 * @param searchTerm The term to highlight.
 * @param options Optional settings for highlighting.
 * @returns A React node with the search term highlighted.
 */
export const getTextWithHighlightedSearchTerm = (
  text: string,
  searchTerm: string,
  options: {
    highLightClassName?: string;
    minHighlightLength?: number;
    customTag?: React.ElementType;
  } = {
    highLightClassName: "fdir-typography--highlight",
    minHighlightLength: 3,
    customTag: "mark",
  },
): React.ReactNode => {
  if (!searchTerm) {
    return text;
  }

  const searchTermIndex = text.toLocaleLowerCase().indexOf(searchTerm.toLocaleLowerCase());

  if (searchTermIndex === -1 || searchTerm.length < (options.minHighlightLength ?? 3)) {
    return text;
  }

  const searchTermEndIndex = searchTermIndex + searchTerm.length;

  return (
    <>
      {text.slice(0, searchTermIndex)}
      {React.createElement(
        options.customTag ?? "mark",
        { className: options.highLightClassName, style: { whiteSpace: "pre-wrap" } },
        text.slice(searchTermIndex, searchTermEndIndex),
      )}
      {text.slice(searchTermEndIndex)}
    </>
  );
};
