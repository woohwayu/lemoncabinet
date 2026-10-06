import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "../button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

function TestDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>직원 등록</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogTitle>
          직원 등록
        </DialogTitle>

        <DialogDescription>
          직원 정보를 입력해주세요.
        </DialogDescription>

        <DialogClose asChild>
          <Button variant="secondary">
            취소
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

describe("Dialog", () => {
  it("opens the dialog from the trigger", async () => {
    const user = userEvent.setup();

    render(<TestDialog />);

    expect(
      screen.queryByRole("dialog"),
    ).toBeNull();

    await user.click(
      screen.getByRole("button", {
        name: "직원 등록",
      }),
    );

    const dialog = screen.getByRole("dialog", {
      name: "직원 등록",
    });

    expect(dialog).toBeTruthy();
  });

  it("provides an accessible description", async () => {
    const user = userEvent.setup();

    render(<TestDialog />);

    await user.click(
      screen.getByRole("button", {
        name: "직원 등록",
      }),
    );

    const dialog = screen.getByRole("dialog", {
      name: "직원 등록",
    });

    const descriptionId =
      dialog.getAttribute("aria-describedby");

    expect(descriptionId).toBeTruthy();

    const description = document.getElementById(
      descriptionId as string,
    );

    expect(description?.textContent).toBe(
      "직원 정보를 입력해주세요.",
    );
  });

  it("closes the dialog from DialogClose", async () => {
    const user = userEvent.setup();

    render(<TestDialog />);

    await user.click(
      screen.getByRole("button", {
        name: "직원 등록",
      }),
    );

    expect(
      screen.getByRole("dialog", {
        name: "직원 등록",
      }),
    ).toBeTruthy();

    await user.click(
      screen.getByRole("button", {
        name: "취소",
      }),
    );

    expect(
      screen.queryByRole("dialog"),
    ).toBeNull();
  });

  it("forwards controlled open state and onOpenChange", async () => {
    const user = userEvent.setup();
    const handleOpenChange = vi.fn();

    render(
      <Dialog
        open
        onOpenChange={handleOpenChange}
      >
        <DialogContent>
          <DialogTitle>
            설정
          </DialogTitle>

          <DialogDescription>
            설정을 변경합니다.
          </DialogDescription>

          <DialogClose asChild>
            <Button>닫기</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>,
    );

    expect(
      screen.getByRole("dialog", {
        name: "설정",
      }),
    ).toBeTruthy();

    await user.click(
      screen.getByRole("button", {
        name: "닫기",
      }),
    );

    expect(handleOpenChange).toHaveBeenCalledWith(false);
  });
});