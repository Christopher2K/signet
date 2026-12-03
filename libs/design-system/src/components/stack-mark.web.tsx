import { colors } from "../tokens.css";
import type { StackMarkProps } from "./stack-mark.types";
import { getStackMaster, type StackTabTone } from "./stack-mark-geometry";

export type { StackMarkProps } from "./stack-mark.types";

const toneColors: Record<StackTabTone, string> = {
  back: colors.logoBack,
  front: colors.accent,
  middle: colors.primary,
};

export const StackMark = ({ label, size = 32 }: StackMarkProps) => {
  const master = getStackMaster(size);

  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      height={size}
      role={label ? "img" : undefined}
      viewBox={master.viewBox}
      width={size}
    >
      <g transform={master.transform}>
        {master.tabs.map((tab) => (
          <path d={tab.path} fill={toneColors[tab.tone]} key={tab.tone} />
        ))}
      </g>
    </svg>
  );
};
