import { useEffect, useRef, useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { CancelSmall } from "@fdir-react/icons";
import { TextField } from "@fdir-react/inputs";
import { Grid, GridItem } from "@fdir-react/layout";

import type { LinkWrapperProps } from "./components/SearchDialogResultContainer/SearchDialogResult";

import { SearchDialogResultContainer } from "./components/SearchDialogResultContainer/SearchDialogResultContainer";

export type SearchModalResultOption = {
  /** versi som beskriver hvor resultate skal redirecte deg */
  to: string;
  /** Teksten som viser på resultatet */
  label: string;
};

export type SearchDialogV1Props = {
  /** Objekt som beskriver resultate */
  results?: SearchModalResultOption[];
  /** Tekst som vises over resultat */
  resultTitle?: string;
  /** Tekst som viser når søk har ingen treff */
  noResultText?: string;
  /** onValueChange gir verdien til inputfeltet når den forandrer seg */
  onValueChange?: (value: string) => void;
  /** Boolks verdi som sier om lasting skal vises istede for resultat */
  isLoading?: boolean;
  /** event når dialog lukkes */
  onClose?: React.Dispatch<React.SetStateAction<void>>;
  /** ref som brukes til å åpne og lukke dialogen */
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  /** ctrl/cmd + k åpner dialogen når false, disabled hvis true */
  disableHotkey?: boolean;
  /** En komponent som wrapper hvert enkelt resultat */
  linkWrapper?: React.ComponentType<LinkWrapperProps>;
};

export const SearchDialogV1 = ({
  results,
  resultTitle,
  noResultText,
  onValueChange,
  isLoading,
  onClose,
  dialogRef,
  disableHotkey = false,
  linkWrapper,
}: SearchDialogV1Props): React.JSX.Element => {
  const [input, setInput] = useState<string>("");

  const resultsRef = useRef<HTMLAnchorElement>(null);
  const inputFieldRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  const handleClose = (): void => {
    setInput("");
    dialogRef.current?.close();
    if (onClose) {
      onClose();
    }
  };

  useEffect(() => {
    const close = (): void => dialogRef.current?.close();
    const open = (): void => dialogRef.current?.showModal();

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (!disableHotkey) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
          event.preventDefault();
          if (dialogRef.current?.open) {
            close();
          } else {
            open();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return (): void => window.removeEventListener("keydown", handleKeyDown);
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleArrowDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowDown") {
      if (resultsRef.current && inputFieldRef.current) {
        if (inputFieldRef.current === document.activeElement) {
          event.preventDefault();
          resultsRef.current.focus();
        }
      }
    }
  };

  return (
    <dialog
      onClose={handleClose}
      className="fdir-search-dialog-v1"
      closedby="any"
      tabIndex={-1}
      onKeyDown={handleArrowDown}
      ref={dialogRef}
    >
      <Grid rowGap="xs">
        <GridItem>
          <Grid rowGap="none">
            <GridItem>
              <TextField
                inputRef={inputFieldRef}
                label=""
                icon={
                  input ? (
                    <div
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        setInput("");
                        if (onValueChange) {
                          onValueChange("");
                        }
                      }}
                    >
                      <IconWrapper source={CancelSmall} />
                    </div>
                  ) : undefined
                }
                value={input}
                onChange={(e) => {
                  setInput(e.target.value.toString());
                  if (onValueChange) {
                    onValueChange(e.target.value.toString());
                  }
                }}
              />
            </GridItem>
            <GridItem>
              <div style={{ height: "4px" }} />
            </GridItem>
          </Grid>
        </GridItem>
        {((results && results.length !== 0) || input) && (
          <GridItem>
            <SearchDialogResultContainer
              inputFieldRef={inputFieldRef}
              resultRef={resultsRef}
              noResultText={noResultText}
              resultTitle={resultTitle}
              linkWrapper={linkWrapper}
              query={input}
              isLoading={isLoading}
              results={results}
              dialogRef={dialogRef}
            />
          </GridItem>
        )}
      </Grid>
    </dialog>
  );
};
