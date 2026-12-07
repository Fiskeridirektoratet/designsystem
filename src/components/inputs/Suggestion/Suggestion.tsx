import type { ComponentProps, ReactNode } from "react";

import {
  EXPERIMENTAL_Suggestion as DigdirSuggestion,
  EXPERIMENTAL_SuggestionClear as DigdirSuggestionClear,
  EXPERIMENTAL_SuggestionEmpty as DigdirSuggestionEmpty,
  EXPERIMENTAL_SuggestionInput as DigdirSuggestionInput,
  EXPERIMENTAL_SuggestionList as DigdirSuggestionList,
  EXPERIMENTAL_SuggestionOption as DigdirSuggestionOption,
  EXPERIMENTAL_SuggestionToggle as DigdirSuggestionToggle,
} from "@digdir/designsystemet-react";

import type { Option } from "../types.ts";

type DigdirSuggestionProps = ComponentProps<typeof DigdirSuggestion>;
type DigdirSuggestionInputProps = ComponentProps<typeof DigdirSuggestionInput>;

export type SuggestionProps = {
  emptyMessage?: ReactNode;
  options: Option[];
  suggestionProps?: DigdirSuggestionProps;
  inputProps?: DigdirSuggestionInputProps;
};

export const Suggestion = ({
  emptyMessage = "Ingen treff",
  options,
  suggestionProps,
  inputProps,
}: SuggestionProps) => (
  <DigdirSuggestion filter {...suggestionProps}>
    <DigdirSuggestionInput {...inputProps} />

    <DigdirSuggestionToggle aria-label="Vis valg" />
    <DigdirSuggestionClear aria-label="Tøm søk" />

    <DigdirSuggestionList>
      <DigdirSuggestionEmpty>{emptyMessage}</DigdirSuggestionEmpty>

      {options.map((option) => (
        <DigdirSuggestionOption
          key={String(option.value)}
          value={String(option.value)}
          label={String(option.label)}
        >
          {option.label}
        </DigdirSuggestionOption>
      ))}
    </DigdirSuggestionList>
  </DigdirSuggestion>
);
