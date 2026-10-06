import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Switch } from "./switch";

describe("Switch", () => {
  it("renders an accessible switch", () => {
    render(
      <Switch>
        알림 받기
      </Switch>,
    );

    const switchControl = screen.getByRole("switch", {
      name: "알림 받기",
    });

    expect(switchControl).toBeTruthy();
  });

  it("toggles when clicked", async () => {
    const user = userEvent.setup();

    render(
      <Switch>
        알림 받기
      </Switch>,
    );

    const switchControl = screen.getByRole("switch", {
      name: "알림 받기",
    }) as HTMLInputElement;

    expect(switchControl.checked).toBe(false);

    await user.click(switchControl);

    expect(switchControl.checked).toBe(true);

    await user.click(switchControl);

    expect(switchControl.checked).toBe(false);
  });

  it("supports defaultChecked", () => {
    render(
      <Switch defaultChecked>
        자동 저장
      </Switch>,
    );

    const switchControl = screen.getByRole("switch", {
      name: "자동 저장",
    }) as HTMLInputElement;

    expect(switchControl.checked).toBe(true);
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();

    render(
      <Switch disabled>
        자동 업데이트
      </Switch>,
    );

    const switchControl = screen.getByRole("switch", {
      name: "자동 업데이트",
    }) as HTMLInputElement;

    await user.click(switchControl);

    expect(switchControl.checked).toBe(false);
    expect(switchControl.disabled).toBe(true);
  });

  it("calls onChange when toggled", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Switch onChange={handleChange}>
        알림 받기
      </Switch>,
    );

    const switchControl = screen.getByRole("switch", {
      name: "알림 받기",
    });

    await user.click(switchControl);

    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});