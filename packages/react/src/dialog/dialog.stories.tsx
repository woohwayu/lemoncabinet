import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          직원 등록
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogTitle>
          직원 등록
        </DialogTitle>

        <DialogDescription>
          새로운 직원의 정보를 입력해주세요.
        </DialogDescription>

        <div
          style={{
            marginTop: "24px",
            display: "flex",
            justifyContent: "flex-end",
            gap: "8px",
          }}
        >
          <DialogClose asChild>
            <Button variant="secondary">
              취소
            </Button>
          </DialogClose>

          <Button>
            저장
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  ),
};