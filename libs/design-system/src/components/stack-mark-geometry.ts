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

const frontTab32 = "M14 9.5A2.5 2.5 0 0 1 16.5 7H26v22l-6-3.6L14 29V9.5Z";
const middleTab32 = "M9 7.5A2.5 2.5 0 0 1 11.5 5H21v22l-6-3.6L9 27v-19.5Z";
const backTab32 = "M4 5.5A2.5 2.5 0 0 1 6.5 3H16v22l-6-3.6L4 25V5.5Z";

const masters: Record<StackMaster["size"], StackMaster> = {
  16: {
    size: 16,
    tabs: [
      {
        path: "M4 4.5A2.5 2.5 0 0 1 6.5 2H13v13l-4.5-2.7L4 15V4.5Z",
        tone: "front",
      },
    ],
    viewBox: "0 0 16 16",
  },
  24: {
    size: 24,
    tabs: [
      {
        path: "M3 5.5A2.5 2.5 0 0 1 5.5 3H15v18l-5.25-3.15L3 21V5.5Z",
        tone: "middle",
      },
      {
        path: "M8 7.5A2.5 2.5 0 0 1 10.5 5H20v18l-5.25-3.15L8 23V7.5Z",
        tone: "front",
      },
    ],
    viewBox: "0 0 24 24",
  },
  32: {
    size: 32,
    tabs: [
      { path: backTab32, tone: "back" },
      { path: middleTab32, tone: "middle" },
      { path: frontTab32, tone: "front" },
    ],
    viewBox: "0 0 32 32",
  },
  48: {
    size: 48,
    tabs: [
      { path: backTab32, tone: "back" },
      { path: middleTab32, tone: "middle" },
      { path: frontTab32, tone: "front" },
    ],
    transform: "translate(24 24) scale(1.5) translate(-16 -16)",
    viewBox: "0 0 48 48",
  },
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
