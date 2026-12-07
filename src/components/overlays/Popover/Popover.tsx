import type { ReactNode } from "react";

export interface PopoverProps {
  children: ReactNode;
  customContentClass?: string;
}

export function Popover({ children, customContentClass }: PopoverProps) {
  return (
    <div className="fdir-popover__container">
      <div
        className={`fdir-popover__content ${customContentClass ?? ""}`}
        aria-label="popover"
        role="alertdialog"
      >
        {children}
      </div>
    </div>
  );
}
