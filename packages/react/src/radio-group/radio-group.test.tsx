import { createRef, useState } from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Radio } from "../radio/radio";
import { FormControl, FormDescription, FormField, FormMessage } from "../form-field/form-field";
import { RadioGroup } from "./radio-group";

function Options() {
  return <>
    <Radio value="staff">사원</Radio>
    <div><Radio value="manager">과장</Radio></div>
  </>;
}

function radio(name: string) {
  return screen.getByRole("radio", { name }) as HTMLInputElement;
}

describe("RadioGroup", () => {
  it("uses a named native fieldset and supports wrapped children", () => {
    const ref = createRef<HTMLFieldSetElement>();
    render(<RadioGroup ref={ref} label="직급" name="position" defaultValue="staff"><Options /></RadioGroup>);
    expect(screen.getByRole("group", { name: "직급" })).toBe(ref.current);
    expect(ref.current?.tagName).toBe("FIELDSET");
    expect(radio("사원").checked).toBe(true);
    expect(radio("과장").name).toBe("position");
  });

  it("selects exclusively via labels and calls both change handlers once", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onChange = vi.fn();
    render(<RadioGroup label="직급" defaultValue="staff" onValueChange={onValueChange}>
      <Radio value="staff">사원</Radio>
      <Radio value="manager" onChange={onChange}>과장</Radio>
    </RadioGroup>);
    await user.click(screen.getByText("과장"));
    expect(radio("사원").checked).toBe(false);
    expect(radio("과장").checked).toBe(true);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("manager");
    expect(onChange).toHaveBeenCalledTimes(1);
    await user.click(screen.getByText("과장"));
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("keeps a controlled value until the parent changes it", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<RadioGroup label="직급" value="staff" onValueChange={onValueChange}><Options /></RadioGroup>);
    await user.click(radio("과장"));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("manager");
    expect(radio("사원").checked).toBe(true);
    expect(radio("과장").checked).toBe(false);
    rerender(<RadioGroup label="직급" value="manager" onValueChange={onValueChange}><Options /></RadioGroup>);
    expect(radio("과장").checked).toBe(true);
    expect(radio("사원").checked).toBe(false);
  });

  it("supports parent state updates, including an empty string value", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState("");
      return <RadioGroup label="선택" value={value} onValueChange={setValue}>
        <Radio value="">없음</Radio><Radio value="staff">사원</Radio>
      </RadioGroup>;
    }
    render(<Controlled />);
    expect(radio("없음").checked).toBe(true);
    await user.click(radio("사원"));
    expect(radio("사원").checked).toBe(true);
    expect(radio("없음").checked).toBe(false);
  });

  it("isolates unnamed groups using generated names", async () => {
    const user = userEvent.setup();
    render(<>
      <RadioGroup label="첫 번째" defaultValue="a"><Radio value="a">첫 A</Radio><Radio value="b">첫 B</Radio></RadioGroup>
      <RadioGroup label="두 번째" defaultValue="a"><Radio value="a">둘 A</Radio><Radio value="b">둘 B</Radio></RadioGroup>
    </>);
    expect(radio("첫 A").name).not.toBe(radio("둘 A").name);
    await user.click(radio("둘 B"));
    expect(radio("첫 A").checked).toBe(true);
    expect(radio("둘 A").checked).toBe(false);
    expect(radio("둘 B").checked).toBe(true);
  });

  it("prevents disabled selection and callbacks, including explicit child false", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RadioGroup label="직급" disabled onValueChange={onValueChange}>
      <Radio value="staff" disabled={false}>사원</Radio>
    </RadioGroup>);
    expect(radio("사원").disabled).toBe(true);
    await user.click(screen.getByText("사원"));
    expect(radio("사원").checked).toBe(false);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("retains individual disabled, size and input ref", () => {
    const ref = createRef<HTMLInputElement>();
    render(<RadioGroup label="직급" size="sm">
      <Radio value="staff">사원</Radio>
      <Radio ref={ref} value="manager" disabled size="md">과장</Radio>
    </RadioGroup>);
    expect(radio("사원").closest("label")?.dataset.size).toBe("sm");
    expect(radio("과장").closest("label")?.dataset.size).toBe("md");
    expect(ref.current).toBe(radio("과장"));
    expect(radio("과장").disabled).toBe(true);
  });

  it("lets the group own name and selection over conflicting child props", () => {
    render(<RadioGroup label="직급" name="position" defaultValue="staff">
      <Radio value="staff" name="other" checked={false}>사원</Radio>
      <Radio value="manager" defaultChecked>과장</Radio>
    </RadioGroup>);
    expect(radio("사원").name).toBe("position");
    expect(radio("사원").checked).toBe(true);
    expect(radio("과장").checked).toBe(false);
  });

  it("validates required input and submits only the selected value", async () => {
    const user = userEvent.setup();
    render(<form aria-label="정보"><RadioGroup label="직급" name="position" required><Options /></RadioGroup></form>);
    const form = screen.getByRole("form", { name: "정보" }) as HTMLFormElement;
    expect(form.checkValidity()).toBe(false);
    expect(new FormData(form).get("position")).toBe(null);
    await user.click(radio("과장"));
    expect(form.checkValidity()).toBe(true);
    expect(new FormData(form).getAll("position")).toEqual(["manager"]);
  });

  it("restores uncontrolled defaults on native reset without a change callback", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<form><RadioGroup label="직급" defaultValue="staff" onValueChange={onValueChange}><Options /></RadioGroup><button type="reset">초기화</button></form>);
    await user.click(radio("과장"));
    await user.click(screen.getByText("초기화"));
    expect(radio("사원").checked).toBe(true);
    expect(radio("과장").checked).toBe(false);
    expect(onValueChange).toHaveBeenCalledTimes(1);
    await user.click(radio("과장"));
    expect(radio("과장").checked).toBe(true);
    expect(onValueChange).toHaveBeenCalledTimes(2);
  });

  it("resets an initially empty group to no selection", async () => {
    const user = userEvent.setup();
    render(<form><RadioGroup label="직급"><Options /></RadioGroup><button type="reset">초기화</button></form>);
    await user.click(radio("과장"));
    await user.click(screen.getByText("초기화"));
    expect(radio("사원").checked).toBe(false);
    expect(radio("과장").checked).toBe(false);
  });

  it("associates all inputs with an external form for submission and reset", async () => {
    const user = userEvent.setup();
    render(<><form id="external" aria-label="외부 폼" /><RadioGroup label="직급" form="external" name="position" defaultValue="staff"><Options /></RadioGroup></>);
    const form = screen.getByRole("form", { name: "외부 폼" }) as HTMLFormElement;
    expect(radio("과장").form).toBe(form);
    await user.click(radio("과장"));
    expect(new FormData(form).get("position")).toBe("manager");
    await act(async () => { form.reset(); });
    expect(radio("사원").checked).toBe(true);
  });

  it("preserves selection when a form reset is cancelled", async () => {
    const user = userEvent.setup();
    render(<form onReset={(event) => event.preventDefault()}><RadioGroup label="직급" defaultValue="staff"><Options /></RadioGroup><button type="reset">초기화</button></form>);
    await user.click(radio("과장"));
    await user.click(screen.getByText("초기화"));
    expect(radio("과장").checked).toBe(true);
    expect(radio("사원").checked).toBe(false);
  });

  it("allows a parent to reset a controlled group", async () => {
    const user = userEvent.setup();
    function ControlledForm() {
      const [value, setValue] = useState("staff");
      return <form onReset={() => setValue("staff")}><RadioGroup label="직급" value={value} onValueChange={setValue}><Options /></RadioGroup><button type="reset">초기화</button></form>;
    }
    render(<ControlledForm />);
    await user.click(radio("과장"));
    await user.click(screen.getByText("초기화"));
    expect(radio("사원").checked).toBe(true);
    await user.click(radio("과장"));
    expect(radio("과장").checked).toBe(true);
  });

  it("uses native arrow navigation, skips disabled options and tabs out", async () => {
    const user = userEvent.setup();
    render(<><RadioGroup label="직급" defaultValue="staff">
      <Radio value="staff">사원</Radio><Radio value="blocked" disabled>대리</Radio><Radio value="manager">과장</Radio>
    </RadioGroup><button>다음</button></>);
    await user.tab();
    expect(document.activeElement).toBe(radio("사원"));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(radio("과장"));
    expect(radio("과장").checked).toBe(true);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "다음" }));
  });

  it("keeps group semantics on the fieldset and individual semantics on inputs", () => {
    render(<><RadioGroup label="직급" aria-invalid aria-describedby="hint" orientation="horizontal" className="custom">
      <Radio value="staff" aria-describedby="detail" aria-invalid={false}>사원</Radio>
      <Radio value="manager">과장</Radio>
    </RadioGroup><p id="hint">직급을 선택하세요.</p><p id="detail">일반 직원</p></>);
    expect(radio("사원").getAttribute("aria-describedby")).toBe("detail");
    expect(radio("사원").getAttribute("aria-invalid")).toBe("false");
    expect(radio("과장").hasAttribute("aria-describedby")).toBe(false);
    expect(radio("과장").hasAttribute("aria-invalid")).toBe(false);
    const group = screen.getByRole("group", { name: "직급" });
    expect(group.getAttribute("aria-describedby")).toBe("hint");
    expect(group.getAttribute("aria-invalid")).toBe("true");
    expect(group.dataset.orientation).toBe("horizontal");
    expect(group.classList.contains("custom")).toBe(true);
  });

  it("connects FormField description and error only to the named group", () => {
    const view = (invalid: boolean) => <FormField invalid={invalid} hasDescription hasMessage>
      <FormControl><RadioGroup label="직급"><Options /></RadioGroup></FormControl>
      <FormDescription>직급 안내</FormDescription><FormMessage>직급 오류</FormMessage>
    </FormField>;
    const { rerender } = render(view(true));
    const description = screen.getByText("직급 안내");
    const error = screen.getByText("직급 오류");
    const group = screen.getByRole("group", { name: "직급", description: "직급 안내 직급 오류" });
    expect(group.getAttribute("aria-describedby")).toBe(`${description.id} ${error.id}`);
    expect(group.getAttribute("aria-invalid")).toBe("true");
    for (const input of screen.getAllByRole("radio")) {
      expect(input.hasAttribute("aria-describedby")).toBe(false);
      expect(input.hasAttribute("aria-invalid")).toBe(false);
    }
    rerender(view(false));
    expect(group.getAttribute("aria-describedby")).toBe(description.id);
    expect(group.hasAttribute("aria-invalid")).toBe(false);
  });

  it.each([false, "grammar", "spelling"] as const)("preserves individual aria-invalid %s across group updates", (invalid) => {
    const view = (groupInvalid: boolean) => <RadioGroup label="직급" aria-invalid={groupInvalid}>
      <Radio value="staff" aria-invalid={invalid}>사원</Radio>
    </RadioGroup>;
    const { rerender } = render(view(true));
    expect(radio("사원").getAttribute("aria-invalid")).toBe(String(invalid));
    rerender(view(false));
    expect(radio("사원").getAttribute("aria-invalid")).toBe(String(invalid));
  });

  it("resets repeatedly even when already at the default", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<form aria-label="정보"><RadioGroup label="직급" name="position" defaultValue="staff" onValueChange={onValueChange}><Options /></RadioGroup></form>);
    const form = screen.getByRole("form", { name: "정보" }) as HTMLFormElement;
    for (let cycle = 0; cycle < 2; cycle++) {
      await act(async () => { form.reset(); });
      expect(radio("사원").checked).toBe(true);
      await user.click(radio("과장"));
      await act(async () => { form.reset(); });
      expect(radio("사원").checked).toBe(true);
      expect(radio("과장").checked).toBe(false);
      expect(new FormData(form).get("position")).toBe("staff");
    }
    expect(onValueChange).toHaveBeenCalledTimes(2);
  });

  it("keeps the controlled parent value on external form reset", async () => {
    const onValueChange = vi.fn();
    const view = (value: string) => <><form id="controlled-form" aria-label="외부" />
      <RadioGroup label="직급" form="controlled-form" name="position" value={value} onValueChange={onValueChange}><Options /></RadioGroup>
    </>;
    const { rerender } = render(view("staff"));
    rerender(view("manager"));
    const form = screen.getByRole("form", { name: "외부" }) as HTMLFormElement;
    await act(async () => { form.reset(); });
    expect(radio("과장").checked).toBe(true);
    expect(radio("사원").checked).toBe(false);
    expect(new FormData(form).get("position")).toBe("manager");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("reattaches reset handling when the external form changes and respects cancellation", async () => {
    const user = userEvent.setup();
    const view = (form: string, cancel = false) => <>
      <form id="first" aria-label="첫 폼" />
      <form id="second" aria-label="둘째 폼" onReset={cancel ? (event) => event.preventDefault() : undefined} />
      <RadioGroup label="직급" form={form} defaultValue="staff"><Options /></RadioGroup>
    </>;
    const { rerender } = render(view("first"));
    await user.click(radio("과장"));
    rerender(view("second", true));
    const first = screen.getByRole("form", { name: "첫 폼" }) as HTMLFormElement;
    const second = screen.getByRole("form", { name: "둘째 폼" }) as HTMLFormElement;
    expect(radio("과장").form).toBe(second);
    await act(async () => { first.reset(); second.reset(); });
    expect(radio("과장").checked).toBe(true);
    rerender(view("second"));
    await act(async () => { second.reset(); });
    expect(radio("사원").checked).toBe(true);
    expect(radio("과장").checked).toBe(false);
  });

  it("does not replace uncontrolled selection on defaultValue updates until reset", async () => {
    const user = userEvent.setup();
    const view = (defaultValue: string) => <form aria-label="정보"><RadioGroup label="직급" defaultValue={defaultValue}>
      <Options /><Radio value="director">부장</Radio>
    </RadioGroup></form>;
    const { rerender } = render(view("staff"));
    await user.click(radio("과장"));
    rerender(view("director"));
    expect(radio("과장").checked).toBe(true);
    await act(async () => { (screen.getByRole("form", { name: "정보" }) as HTMLFormElement).reset(); });
    expect(radio("부장").checked).toBe(true);
    expect(radio("과장").checked).toBe(false);
  });

  it("updates and clears fieldset and input refs", () => {
    const firstGroup = createRef<HTMLFieldSetElement>();
    const nextGroup = createRef<HTMLFieldSetElement>();
    const firstInput = createRef<HTMLInputElement>();
    const nextInput = createRef<HTMLInputElement>();
    const { rerender, unmount } = render(<RadioGroup label="직급" ref={firstGroup}><Radio ref={firstInput}>사원</Radio></RadioGroup>);
    const fieldset = firstGroup.current;
    const input = firstInput.current;
    rerender(<RadioGroup label="직급" ref={nextGroup}><Radio ref={nextInput}>사원</Radio></RadioGroup>);
    expect(firstGroup.current).toBe(null);
    expect(firstInput.current).toBe(null);
    expect(nextGroup.current).toBe(fieldset);
    expect(nextInput.current).toBe(input);
    unmount();
    expect(nextGroup.current).toBe(null);
    expect(nextInput.current).toBe(null);
  });

  it.each(["horizontal", "vertical"] as const)("supports arrow wrapping and reverse tab in %s layout", async (orientation) => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<><button>이전</button><RadioGroup label="직급" orientation={orientation} defaultValue="staff" onValueChange={onValueChange}>
      <Options /><Radio value="blocked" disabled>선택 불가</Radio>
    </RadioGroup><button>다음</button></>);
    await user.tab();
    await user.tab();
    await user.keyboard("{ArrowUp}");
    expect(radio("과장").checked).toBe(true);
    expect(document.activeElement).toBe(radio("과장"));
    await user.keyboard("{ArrowDown}");
    expect(radio("사원").checked).toBe(true);
    expect(onValueChange.mock.calls).toEqual([["manager"], ["staff"]]);
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "이전" }));
  });

  it("skips a disabled group in tab order and excludes it from submission", async () => {
    const user = userEvent.setup();
    render(<form aria-label="정보"><RadioGroup label="직급" disabled required name="position" defaultValue="staff"><Options /></RadioGroup><button>다음</button></form>);
    const form = screen.getByRole("form", { name: "정보" }) as HTMLFormElement;
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "다음" }));
    expect(form.checkValidity()).toBe(true);
    expect(new FormData(form).has("position")).toBe(false);
  });

  it("preserves standalone defaultChecked, native reset and individual accessibility", async () => {
    const user = userEvent.setup();
    render(<><form id="standalone-form" aria-label="독립 폼" />
      <Radio form="standalone-form" name="position" value="staff" defaultChecked aria-describedby="detail" aria-invalid="spelling">사원</Radio>
      <Radio form="standalone-form" name="position" value="manager">과장</Radio><p id="detail">직원 설명</p>
    </>);
    const form = screen.getByRole("form", { name: "독립 폼" }) as HTMLFormElement;
    await user.click(radio("과장"));
    expect(radio("사원").checked).toBe(false);
    await act(async () => { form.reset(); });
    expect(radio("사원").checked).toBe(true);
    expect(new FormData(form).get("position")).toBe("staff");
    expect(radio("사원").getAttribute("aria-describedby")).toBe("detail");
    expect(radio("사원").getAttribute("aria-invalid")).toBe("spelling");
  });

  it("preserves standalone controlled Radio behavior and input ref", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    render(<Radio ref={ref} name="standalone" value="staff" checked={false} onChange={onChange}>사원</Radio>);
    await user.click(radio("사원"));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(ref.current).toBe(radio("사원"));
    expect(ref.current?.checked).toBe(false);
    expect(ref.current?.name).toBe("standalone");
    expect(ref.current?.closest("label")?.dataset.size).toBe("md");
  });
});
