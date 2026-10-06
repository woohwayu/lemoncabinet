import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("renders an accessible checkbox", () => {
    render(
      <Checkbox>
        약관에 동의합니다
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "약관에 동의합니다",
    });

    expect(checkbox).toBeTruthy();
  });

  it("toggles when clicked", async () => {
    const user = userEvent.setup();

    render(
      <Checkbox>
        약관에 동의합니다
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "약관에 동의합니다",
    }) as HTMLInputElement;

    expect(checkbox.checked).toBe(false);

    await user.click(checkbox);

    expect(checkbox.checked).toBe(true);

    await user.click(checkbox);

    expect(checkbox.checked).toBe(false);
  });

  it("supports defaultChecked", () => {
    render(
      <Checkbox defaultChecked>
        이메일 수신
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "이메일 수신",
    }) as HTMLInputElement;

    expect(checkbox.checked).toBe(true);
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();

    render(
      <Checkbox disabled>
        선택 불가
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "선택 불가",
    }) as HTMLInputElement;

    await user.click(checkbox);

    expect(checkbox.checked).toBe(false);
    expect(checkbox.disabled).toBe(true);
  });

  it("calls onChange when toggled", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Checkbox onChange={handleChange}>
        약관에 동의합니다
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "약관에 동의합니다",
    });

    await user.click(checkbox);

    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it("forwards native input props", () => {
    render(
      <Checkbox
        name="terms"
        value="accepted"
        required
      >
        약관에 동의합니다
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "약관에 동의합니다",
    }) as HTMLInputElement;

    expect(checkbox.name).toBe("terms");
    expect(checkbox.value).toBe("accepted");
    expect(checkbox.required).toBe(true);
  });

  it("applies size", () => {
    const { container } = render(
      <Checkbox size="sm">
        작은 체크박스
      </Checkbox>,
    );

    const root = container.querySelector(".lc-checkbox");

    expect(root?.getAttribute("data-size")).toBe("sm");
  });

  it("applies className to the component root", () => {
    const { container } = render(
      <Checkbox className="custom-checkbox">
        약관 동의
      </Checkbox>,
    );

    const root = container.querySelector(
      ".lc-checkbox",
    );

    expect(
      root?.classList.contains("custom-checkbox"),
    ).toBe(true);
  });
});