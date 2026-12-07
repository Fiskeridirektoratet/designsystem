import { LoaderWaves } from "@fdir-react/components/assets/graphics/Waves";
import clsx from "clsx";

export interface WaveLoaderProps {
  className?: string;
  ariaText?: string;
  size?: "sm" | "lg";
}

export const WaveLoader = (props: WaveLoaderProps) => {
  const { className = "", ariaText = "laster", size } = props;

  return (
    <div
      className={clsx("fdir-wave-loader", className, size)}
      role="status"
      aria-busy
      aria-live="polite"
      aria-label={ariaText}
    >
      <div className={clsx("fdir-wave-loader__waves", size)}>
        <LoaderWaves />
      </div>
    </div>
  );
};
