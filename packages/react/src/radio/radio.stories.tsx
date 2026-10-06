import type { Meta, StoryObj } from "@storybook/react-vite";

import { Radio } from "./radio";

const meta = {
  title: "Components/Radio",
  component: Radio,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    children: "라디오",
  },
} satisfies Meta<typeof Radio>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Small: Story = {
  args: {
    size: "sm",
  },
};

export const Group: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <Radio
        name="position"
        value="staff"
      >
        사원
      </Radio>

      <Radio
        name="position"
        value="assistant-manager"
      >
        대리
      </Radio>

      <Radio
        name="position"
        value="manager"
        defaultChecked
      >
        과장
      </Radio>

      <Radio
        name="position"
        value="deputy-manager"
      >
        차장
      </Radio>
    </div>
  ),
};