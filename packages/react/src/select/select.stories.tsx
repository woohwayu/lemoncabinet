import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

const meta = {
  title: "Components/Select",
  component: SelectTrigger,
  parameters: {
    layout: "centered",
  },
  args: {
    size: "md",
  },
  render: (args) => (
    <div style={{ width: 280 }}>
      <Select>
        <SelectTrigger {...args} aria-label="Department">
          <SelectValue placeholder="Select a department" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="design">Design</SelectItem>
          <SelectItem value="frontend">Frontend</SelectItem>
          <SelectItem value="planning">Planning</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
} satisfies Meta<typeof SelectTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    size: "sm",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const DefaultValue: Story = {
  render: (args) => (
    <div style={{ width: 280 }}>
      <Select defaultValue="frontend">
        <SelectTrigger {...args} aria-label="Department">
          <SelectValue placeholder="Select a department" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="design">Design</SelectItem>
          <SelectItem value="frontend">Frontend</SelectItem>
          <SelectItem value="planning">Planning</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const DisabledItem: Story = {
  render: (args) => (
    <div style={{ width: 280 }}>
      <Select>
        <SelectTrigger {...args} aria-label="Department">
          <SelectValue placeholder="Select a department" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="design">Design</SelectItem>
          <SelectItem value="frontend" disabled>
            Frontend (Unavailable)
          </SelectItem>
          <SelectItem value="planning">Planning</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};