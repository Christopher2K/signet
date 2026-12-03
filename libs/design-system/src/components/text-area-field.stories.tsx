import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { css, html } from "react-strict-dom";
import { fn } from "storybook/test";
import { colors, spacing } from "../tokens.css";
import { TextAreaField } from "./text-area-field";

const meta = {
  title: "Design System/TextAreaField",
  component: TextAreaField,
  args: {
    id: "story-notes",
    label: "Notes",
    onValueChange: fn(),
    placeholder: "Why is this worth keeping?",
    rows: 4,
    value: "",
  },
  argTypes: {
    disabled: { control: "boolean" },
    error: { control: "text" },
    label: { control: "text" },
    size: { control: "select", options: ["md", "lg"] },
    value: { control: "text" },
  },
  decorators: [
    (Story) => (
      <html.div data-layoutconformance="strict" style={styles.canvas}>
        <Story />
      </html.div>
    ),
  ],
} satisfies Meta<typeof TextAreaField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: "A short paragraph that wraps across the available width.",
  },
};

export const WithError: Story = {
  args: {
    error: "Notes must be 2,000 characters or fewer.",
    value: "Too much detail.",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: "Saved notes are read-only while another change is pending.",
  },
};

export const Large: Story = {
  args: {
    id: "story-large-notes",
    size: "lg",
    value: "The large control keeps a 112px minimum and radius-lg corners.",
  },
};

export const Dark: Story = {
  args: {
    value: "Notes follow the active color scheme.",
  },
  parameters: {
    chromatic: { prefersColorScheme: "dark" },
  },
};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState("Editable notes");
    return <TextAreaField {...args} onValueChange={setValue} value={value} />;
  },
};

const styles = css.create({
  canvas: {
    backgroundColor: colors.background,
    display: "flex",
    maxWidth: 400,
    padding: spacing[6],
    width: "100%",
  },
});
