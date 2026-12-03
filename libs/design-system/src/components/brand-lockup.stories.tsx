import type { Meta, StoryObj } from "@storybook/react";
import { css, html } from "react-strict-dom";
import { colors, spacing } from "../tokens.css";
import { BrandLockup } from "./brand-lockup";

const meta = {
  title: "Design System/BrandLockup",
  component: BrandLockup,
  args: {
    layout: "horizontal",
    size: 32,
    tone: "text",
    wordmark: "Signet",
  },
  argTypes: {
    layout: { control: "select", options: ["horizontal", "stacked"] },
    size: { control: "number" },
    tone: { control: "select", options: ["text", "accent"] },
    wordmark: { control: "text" },
  },
  decorators: [
    (Story) => (
      <html.div data-layoutconformance="strict" style={styles.canvas}>
        <Story />
      </html.div>
    ),
  ],
} satisfies Meta<typeof BrandLockup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Compact: Story = {
  args: {
    size: 24,
  },
};

export const Accent: Story = {
  args: {
    tone: "accent",
  },
};

export const Stacked: Story = {
  args: {
    layout: "stacked",
    size: 48,
  },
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
});
