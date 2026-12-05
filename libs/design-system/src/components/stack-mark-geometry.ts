/** Color roles used by the Stack's back-to-front tabs. */
export type StackTabTone = "back" | "front" | "middle";

/** One tab in an optical master. */
export type StackTab = {
  path: string;
  tone: StackTabTone;
};

/** Optical master geometry for a rendered-size range. */
export type StackMaster = {
  size: 16 | 24 | 32 | 48;
  tabs: StackTab[];
  transform?: string;
  viewBox: string;
};

/** One master tab, in master-grid pixels. */
type TabSpec = {
  /** Color role of the tab. */
  tone: StackTabTone;
  /** Left edge. */
  x: number;
  /** Top edge. */
  y: number;
  /** Tab width. */
  width: number;
  /** Tab height, including the notch. */
  height: number;
  /** Radius of the rounded top corners. */
  radius: number;
  /** Depth of the bottom V-notch. */
  notch: number;
};

const format = (value: number): string => String(Math.round(value * 100) / 100);

/** Full outline of one tab. */
const tabPath = ({ height, notch, radius, width, x, y }: TabSpec): string =>
  `M${format(x)} ${format(y + radius)}A${format(radius)} ${format(radius)} 0 0 1 ${format(x + radius)} ${format(y)}H${format(x + width - radius)}A${format(radius)} ${format(radius)} 0 0 1 ${format(x + width)} ${format(y + radius)}V${format(y + height)}L${format(x + width / 2)} ${format(y + height - notch)}L${format(x)} ${format(y + height)}Z`;

/**
 * Outline of a tab cut away by the tab in front of it. The boundary follows
 * that tab's outline expanded by the gap (its top edge, its rounded corner at
 * radius + gap, and its left edge down to this tab's notch), so the gap is a
 * transparent cut-out baked into the path — no mask or surface colour needed.
 */
const cutTabPath = (tab: TabSpec, front: TabSpec, gap: number): string => {
  const expandedLeft = front.x - gap;
  const expandedRadius = front.radius + gap;
  const bottom = tab.y + tab.height;
  const cutoffY =
    bottom - tab.notch * ((expandedLeft - tab.x) / (tab.width / 2));

  return `M${format(tab.x)} ${format(tab.y + tab.radius)}A${format(tab.radius)} ${format(tab.radius)} 0 0 1 ${format(tab.x + tab.radius)} ${format(tab.y)}H${format(tab.x + tab.width - tab.radius)}A${format(tab.radius)} ${format(tab.radius)} 0 0 1 ${format(tab.x + tab.width)} ${format(tab.y + tab.radius)}V${format(front.y - gap)}H${format(front.x + front.radius)}A${format(expandedRadius)} ${format(expandedRadius)} 0 0 0 ${format(expandedLeft)} ${format(front.y + front.radius)}V${format(cutoffY)}L${format(tab.x)} ${format(bottom)}Z`;
};

/** Builds a master from its tab specs and the gap between successive tabs. */
const createMaster = (
  size: StackMaster["size"],
  gap: number,
  specs: TabSpec[],
): StackMaster => ({
  size,
  tabs: specs.map((spec, index) => ({
    path:
      index + 1 < specs.length
        ? cutTabPath(spec, specs[index + 1], gap)
        : tabPath(spec),
    tone: spec.tone,
  })),
  viewBox: `0 0 ${size} ${size}`,
});

/**
 * Canonical optical masters (Doop §47, DESIGN.md §3.4). Each master is drawn
 * on its own pixel grid at its design size; never scale one into another
 * range. Tabs step down and across as they come forward.
 */
const masters: Record<StackMaster["size"], StackMaster> = {
  16: createMaster(16, 0, [
    { tone: "front", x: 3, y: 1, width: 10, height: 14, radius: 2, notch: 3 },
  ]),
  24: createMaster(24, 2, [
    { tone: "middle", x: 2, y: 1, width: 12, height: 19, radius: 3, notch: 4 },
    { tone: "front", x: 10, y: 4, width: 12, height: 19, radius: 3, notch: 4 },
  ]),
  32: createMaster(32, 2, [
    { tone: "back", x: 2, y: 2, width: 14, height: 21, radius: 3.5, notch: 5 },
    {
      tone: "middle",
      x: 9,
      y: 5.5,
      width: 14,
      height: 21,
      radius: 3.5,
      notch: 5,
    },
    {
      tone: "front",
      x: 16,
      y: 9,
      width: 14,
      height: 21,
      radius: 3.5,
      notch: 5,
    },
  ]),
  48: createMaster(48, 2, [
    { tone: "back", x: 4, y: 4, width: 20, height: 30, radius: 5, notch: 7 },
    { tone: "middle", x: 14, y: 9, width: 20, height: 30, radius: 5, notch: 7 },
    { tone: "front", x: 24, y: 14, width: 20, height: 30, radius: 5, notch: 7 },
  ]),
};

/** Selects the optical master for a rendered CSS-pixel size. */
export const getStackMaster = (size: number): StackMaster => {
  if (size <= 16) {
    return masters[16];
  }
  if (size <= 24) {
    return masters[24];
  }
  return size <= 40 ? masters[32] : masters[48];
};
