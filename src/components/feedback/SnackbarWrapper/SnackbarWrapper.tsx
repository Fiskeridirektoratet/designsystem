import type { ReactElement, ReactNode } from "react";
import React, { createContext, useCallback, useState } from "react";

import type { SnackbarProps } from "@fdir-react/components/feedback";

import { Snackbar } from "@fdir-react/components/feedback";
import clsx from "clsx";

export type SnackbarFunction = (snackbarProps: SnackbarProps) => () => void;
export const SnackbarContext = createContext<SnackbarFunction>(() => () => undefined);
export type WrappedSnackbarProps = { closed: boolean; id: number } & SnackbarProps;

export const SnackbarWrapper: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [snackbarProps, setSnackbarProps] = useState<WrappedSnackbarProps[]>([]);

  const cachedTriggerSnackbar = useCallback((sbp: SnackbarProps): (() => void) => {
    const newSnackbar = {
      ...sbp,
      closed: false,
      id: Math.random(),
    };

    setSnackbarProps((pv) => [...pv, newSnackbar]);

    const closeSnackbar = () => {
      newSnackbar.closed = true;
    };

    return closeSnackbar;
  }, []);

  const renderSnackbar = (sp: WrappedSnackbarProps): ReactElement | null => {
    const propsWithDefaults: SnackbarProps = {
      ...sp,
      useAnimation: true,
      onClose: () => {
        setTimeout(() => {
          setSnackbarProps((pv) => {
            const index = pv.findIndex((e) => e.id === sp.id);
            const newArray = [...pv];
            newArray[index] = { ...pv[index], closed: true, showCloseButton: false };
            return newArray;
          });
        }, 300);
        sp.onClose?.();
      },
    };

    return (
      <div
        key={sp.id}
        className={clsx("fdir-snackbar-stack-container", { "fdir-snackbar-closed": sp.closed })}
      >
        <Snackbar {...propsWithDefaults} />
      </div>
    );
  };

  return (
    <>
      <div className="fdir-snackbar-wrapper">{snackbarProps.map(renderSnackbar)}</div>
      <SnackbarContext.Provider value={cachedTriggerSnackbar}>{children}</SnackbarContext.Provider>
    </>
  );
};
