/** Brand lockup composition. */
export type BrandLockupLayout = "horizontal" | "stacked";

/** Wordmark color role. */
export type BrandLockupTone = "accent" | "text";

/** Signet Stack mark plus translated wordmark properties. */
export type BrandLockupProps = {
  /** Lockup direction, defaulting to horizontal. */
  layout?: BrandLockupLayout;
  /** Requested mark size in CSS pixels. */
  size?: number;
  /** Wordmark color role, defaulting to the primary text color. */
  tone?: BrandLockupTone;
  /** Translated product name supplied by the caller. */
  wordmark: string;
};
