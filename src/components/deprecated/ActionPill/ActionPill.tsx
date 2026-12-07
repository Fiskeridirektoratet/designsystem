export interface ActionPillProps {
  /** Teksten som vises inni pillen */
  text: string;
  /** True for handling som er utført (frivillig) */
  done?: boolean;
}

/**
 * @deprecated
 * Vil bli erstattet av det nye komponentet `Chip`
 */
export const ActionPill = ({ text, done }: ActionPillProps) => (
  <div className={`fdir-pill fdir-action-pill${done ? "--done" : ""}`}>{text}</div>
);
