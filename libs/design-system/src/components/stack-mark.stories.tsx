import type { Meta, StoryObj } from "@storybook/react";
import { css, html } from "react-strict-dom";
import { colors, spacing } from "../tokens.css";
import { StackMark } from "./stack-mark";

const sizes = [16, 20, 24, 28, 32, 40, 48];

const meta = {
  title: "Design System/StackMark",
  component: StackMark,
  args: {
    size: 32,
  },
  argTypes: {
    label: { control: "text" },
    size: { control: "number" },
  },
  decorators: [
    (Story) => (
      <html.div data-layoutconformance="strict" style={styles.canvas}>
        <Story />
      </html.div>
    ),
  ],
} satisfies Meta<typeof StackMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OpticalMasters: Story = {
  render: () => (
    <html.div style={styles.row}>
      {sizes.map((size) => (
        <html.div key={size} style={styles.cell}>
          <StackMark size={size} />
          <html.span style={styles.caption}>{size}</html.span>
        </html.div>
      ))}
    </html.div>
  ),
};

export const Dark: Story = {
  parameters: {
    chromatic: { prefersColorScheme: "dark" },
  },
};

const styles = css.create({
  canvas: {
    backgroundColor: colors.background,
    padding: spacing[6],
  },
  row: {
    alignItems: "flex-end",
    display: "flex",
    flexWrap: "wrap",
    gap: spacing[4],
  },
  cell: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: spacing[2],
  },
  caption: {
    color: colors.textSecondary,
    fontSize: 11,
  },
});
