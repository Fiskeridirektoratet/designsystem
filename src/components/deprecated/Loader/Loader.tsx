import clsx from "clsx";

export interface LoaderProps {
  /** Eventuelle ekstra klassenavn. */
  className?: string;
  /** Beskrivende melding på hva som lastes, leses kun av skjermleser. */
  ariaText?: string;
  /** Aktiverer en mer kompakt visning. */
  size?: "default" | "small" | "tiny";
}
/**
 * @deprecated
 * Is replaced by the 'WaveLoader' component.
 */
export const Loader = (props: LoaderProps) => {
  const { className = "", ariaText = "laster", size = "default" } = props;

  return (
    <div
      className={clsx(
        "fdir-loader",
        { "fdir-loader--small": size === "small", "fdir-loader--tiny": size === "tiny" },
        className,
      )}
      role="status"
      aria-busy
      aria-live="polite"
      aria-label={ariaText}
    >
      <div className="fdir-loader__indicator" />
    </div>
  );
};
