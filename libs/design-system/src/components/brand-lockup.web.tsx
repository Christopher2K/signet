import { css, html } from "react-strict-dom";
import { colors, spacing, typography } from "../tokens.css";
import type { BrandLockupProps } from "./brand-lockup.types";
import { StackMark } from "./stack-mark";
import { getStackMaster } from "./stack-mark-geometry";

export type {
  BrandLockupLayout,
  BrandLockupProps,
  BrandLockupTone,
} from "./brand-lockup.types";

type WordmarkVariant = "body" | "caption" | "headline" | "title";

const horizontalVariants: Record<16 | 24 | 32 | 48, WordmarkVariant> = {
  16: "caption",
  24: "body",
  32: "title",
  48: "headline",
};

const stackedVariants: Record<16 | 24 | 32 | 48, WordmarkVariant> = {
  16: "caption",
  24: "caption",
  32: "body",
  48: "title",
};

export const BrandLockup = ({
  layout = "horizontal",
  size = 32,
  tone = "text",
  wordmark,
}: BrandLockupProps) => {
  const stacked = layout === "stacked";
  const master = getStackMaster(size).size;
  const markSize = stacked ? Math.max(size, 32) : Math.max(size, 24);
  const wordmarkVariant = stacked
    ? stackedVariants[master]
    : horizontalVariants[master];
  const gapStyle =
    master >= 48
      ? stacked
        ? styles.stackedGapWide
        : styles.horizontalGapWide
      : stacked
        ? styles.stackedGap
        : styles.horizontalGap;

  return (
    <html.span
      style={[
        styles.lockup,
        toneStyles[tone],
        stacked ? styles.stacked : styles.horizontal,
        gapStyle,
      ]}
    >
      <StackMark size={markSize} />
      <html.span style={[styles.wordmark, wordmarkStyles[wordmarkVariant]]}>
        {wordmark}
      </html.span>
    </html.span>
  );
};

const styles = css.create({
  lockup: {
    alignItems: "center",
    display: "inline-flex",
  },
  horizontal: {
    flexDirection: "row",
  },
  stacked: {
    flexDirection: "column",
  },
  horizontalGap: {
    gap: spacing[2],
  },
  horizontalGapWide: {
    gap: spacing[4],
  },
  stackedGap: {
    gap: spacing[1],
  },
  stackedGapWide: {
    gap: spacing[2],
  },
  wordmark: {
    fontFamily: typography.fontFamily,
    fontWeight: "700",
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
});

const toneStyles = css.create({
  accent: {
    color: colors.accent,
  },
  text: {
    color: colors.text,
  },
});

const wordmarkStyles = css.create({
  caption: {
    fontSize: typography.captionSize,
  },
  body: {
    fontSize: typography.bodySize,
  },
  title: {
    fontSize: typography.titleSize,
  },
  headline: {
    fontSize: typography.headlineSize,
  },
});
