import type { Meta, StoryObj } from "@storybook/react";
import { css, html } from "react-strict-dom";
import { colors, spacing, typography } from "../tokens.css";
import { Icon, type IconName } from "./icon";

const names: IconName[] = [
  "bookmark",
  "arrow-square-out",
  "pencil",
  "trash",
  "plus",
  "grid",
  "list",
  "sign-out",
  "warning",
  "x",
];

const meta = {
  title: "Design System/Icon",
  component: Icon,
  args: {
    name: "bookmark",
    size: 24,
  },
  argTypes: {
    color: { control: "color" },
    name: { control: "select", options: names },
    size: { control: "number" },
  },
  decorators: [
    (Story) => (
      <html.div data-layoutconformance="strict" style={styles.canvas}>
        <Story />
      </html.div>
    ),
  ],
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllProductIcons: Story = {
  render: () => (
    <html.div style={styles.grid}>
      {names.map((name) => (
        <html.div key={name} style={styles.cell}>
          <Icon name={name} size={28} />
          <html.span style={styles.caption}>{name}</html.span>
        </html.div>
      ))}
    </html.div>
  ),
};

const styles = css.create({
  canvas: {
    backgroundColor: colors.background,
    color: colors.text,
    padding: spacing[6],
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: spacing[4],
  },
  cell: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: spacing[2],
    width: 96,
  },
  caption: {
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 11,
    textAlign: "center",
  },
});
