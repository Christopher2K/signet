import { StyleSheet, Text, View } from "react-native";
import { nativeFontFamily, useNativeTheme } from "../native-theme";
import type { BrandLockupProps } from "./brand-lockup.types";
import { StackMark } from "./stack-mark";

export type {
  BrandLockupLayout,
  BrandLockupProps,
  BrandLockupTone,
} from "./brand-lockup.types";

const horizontalRatio = 0.625;
const stackedRatio = 0.5;
const horizontalGapDivisor = 3;
const stackedGapDivisor = 5;

export const BrandLockup = ({
  layout = "horizontal",
  size = 32,
  tone = "text",
  wordmark,
}: BrandLockupProps) => {
  const theme = useNativeTheme();
  const stacked = layout === "stacked";
  const markSize = stacked ? Math.max(size, 32) : Math.max(size, 24);
  const wordmarkSize = Math.round(
    markSize * (stacked ? stackedRatio : horizontalRatio),
  );
  const gap = markSize / (stacked ? stackedGapDivisor : horizontalGapDivisor);

  return (
    <View
      style={[
        styles.lockup,
        { gap },
        stacked ? styles.stacked : styles.horizontal,
      ]}
    >
      <StackMark size={markSize} />
      <Text
        style={{
          color: tone === "accent" ? theme.accent : theme.text,
          fontFamily: nativeFontFamily,
          fontSize: wordmarkSize,
          fontWeight: "700",
          lineHeight: wordmarkSize,
        }}
      >
        {wordmark}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  lockup: {
    alignItems: "center",
  },
  horizontal: {
    flexDirection: "row",
  },
  stacked: {
    flexDirection: "column",
  },
});
