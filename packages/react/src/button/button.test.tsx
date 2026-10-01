import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { Button } from "./button";

describe("Button", () => {
  it("defaults to type button", () => {
    render(<Button>저장</Button>);

    const button = screen.getByRole("button", {
      name: "저장",
    });

    expect(button.getAttribute("type")).toBe(
      "button",
    );
  });

  it("applies variant", () => {
    render(
      <Button variant="secondary">
        취소
      </Button>,
    );

    const button = screen.getByRole("button", {
      name: "취소",
    });

    expect(
      button.getAttribute("data-variant"),
    ).toBe("secondary");
  });

  it("applies size", () => {
    render(
      <Button size="sm">
        저장
      </Button>,
    );

    const button = screen.getByRole("button", {
      name: "저장",
    });

    expect(
      button.getAttribute("data-size"),
    ).toBe("sm");
  });

  it("supports disabled", () => {
    render(
      <Button disabled>
        저장
      </Button>,
    );

    const button = screen.getByRole("button", {
      name: "저장",
    });

    expect(
      (button as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it("forwards native button props", () => {
    render(
      <Button
        aria-label="직원 저장"
        name="save"
      >
        저장
      </Button>,
    );

    const button = screen.getByRole("button", {
      name: "직원 저장",
    });

    expect(button.getAttribute("name")).toBe(
      "save",
    );
  });

  it("merges custom className", () => {
    render(
      <Button className="custom-button">
        저장
      </Button>,
    );

    const button = screen.getByRole("button", {
      name: "저장",
    });

    expect(
      button.classList.contains("lc-button"),
    ).toBe(true);

    expect(
      button.classList.contains("custom-button"),
    ).toBe(true);
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button onClick={handleClick}>
        저장
      </Button>,
    );

    await user.click(
      screen.getByRole("button", {
        name: "저장",
      }),
    );

    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button
        disabled
        onClick={handleClick}
      >
        저장
      </Button>,
    );

    await user.click(
      screen.getByRole("button", {
        name: "저장",
      }),
    );

    expect(handleClick).not.toHaveBeenCalled();
  });
});