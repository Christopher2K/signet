import { G, Path, Svg } from "react-native-svg";
import { useNativeTheme } from "../native-theme";
import type { StackMarkProps } from "./stack-mark.types";
import { getStackMaster, type StackTabTone } from "./stack-mark-geometry";

export type { StackMarkProps } from "./stack-mark.types";

export const StackMark = ({ label, size = 32 }: StackMarkProps) => {
  const theme = useNativeTheme();
  const master = getStackMaster(size);
  const toneColors: Record<StackTabTone, string> = {
    back: theme.logoBack,
    front: theme.accent,
    middle: theme.primary,
  };

  return (
    <Svg
      accessibilityLabel={label}
      accessible={Boolean(label)}
      height={size}
      viewBox={master.viewBox}
      width={size}
    >
      <G transform={master.transform}>
        {master.tabs.map((tab) => (
          <Path d={tab.path} fill={toneColors[tab.tone]} key={tab.tone} />
        ))}
      </G>
    </Svg>
  );
};
