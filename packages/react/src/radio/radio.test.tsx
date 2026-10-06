import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Radio } from "./radio";

describe("Radio", () => {
  it("renders an accessible radio", () => {
    render(
      <Radio name="position" value="staff">
        사원
      </Radio>,
    );

    const radio = screen.getByRole("radio", {
      name: "사원",
    });

    expect(radio).toBeTruthy();
  });

  it("selects the radio when clicked", async () => {
    const user = userEvent.setup();

    render(
      <Radio name="position" value="staff">
        사원
      </Radio>,
    );

    const radio = screen.getByRole("radio", {
      name: "사원",
    }) as HTMLInputElement;

    expect(radio.checked).toBe(false);

    await user.click(radio);

    expect(radio.checked).toBe(true);
  });

  it("allows only one radio in the same group to be selected", async () => {
    const user = userEvent.setup();

    render(
      <>
        <Radio
          name="position"
          value="staff"
          defaultChecked
        >
          사원
        </Radio>

        <Radio
          name="position"
          value="manager"
        >
          과장
        </Radio>
      </>,
    );

    const staff = screen.getByRole("radio", {
      name: "사원",
    }) as HTMLInputElement;

    const manager = screen.getByRole("radio", {
      name: "과장",
    }) as HTMLInputElement;

    expect(staff.checked).toBe(true);
    expect(manager.checked).toBe(false);

    await user.click(manager);

    expect(staff.checked).toBe(false);
    expect(manager.checked).toBe(true);
  });

  it("does not select when disabled", async () => {
    const user = userEvent.setup();

    render(
      <Radio
        name="position"
        value="staff"
        disabled
      >
        사원
      </Radio>,
    );

    const radio = screen.getByRole("radio", {
      name: "사원",
    }) as HTMLInputElement;

    await user.click(radio);

    expect(radio.checked).toBe(false);
    expect(radio.disabled).toBe(true);
  });

  it("calls onChange when selected", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Radio
        name="position"
        value="staff"
        onChange={handleChange}
      >
        사원
      </Radio>,
    );

    const radio = screen.getByRole("radio", {
      name: "사원",
    });

    await user.click(radio);

    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});