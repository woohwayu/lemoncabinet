import { useId, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Radio } from "../radio/radio";
import { FormControl, FormDescription, FormField, FormMessage } from "../form-field/form-field";
import { RadioGroup } from "./radio-group";

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  parameters: {
    layout: "centered",
    docs: { description: { component: "기존 Radio를 조합하는 native fieldset/legend 그룹입니다. value는 제어형, defaultValue는 비제어형입니다. 항목에는 고유한 문자열 value를 지정하세요. 그룹 내부에서는 개별 Radio의 name/checked/defaultChecked를 사용하지 않습니다. orientation은 배치만 변경하며 키보드 동작은 브라우저 기본 동작을 따릅니다." } },
  },
  tags: ["autodocs"],
  args: {
    label: "직급",
    children: <><Radio value="staff">사원</Radio><Radio value="assistant-manager">대리</Radio><Radio value="manager">과장</Radio></>,
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DefaultValue: Story = { args: { defaultValue: "staff" } };
export const Horizontal: Story = { args: { orientation: "horizontal", defaultValue: "staff" } };
export const Small: Story = { args: { size: "sm" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "staff" } };
export const DisabledOption: Story = {
  args: { children: <><Radio value="staff">사원</Radio><Radio value="assistant-manager" disabled>대리 (선택 불가)</Radio><Radio value="manager">과장</Radio></> },
};

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [value, setValue] = useState("staff");
    return <><RadioGroup {...args} value={value} onValueChange={setValue} /><p>선택값: {value}</p><button type="button" onClick={() => setValue("staff")}>사원으로 변경</button></>;
  },
};

export const RequiredForm: Story = {
  render: function RequiredFormStory(args) {
    const [submitted, setSubmitted] = useState("");
    return <form onSubmit={(event) => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get("position")));
    }} onReset={() => setSubmitted("")}>
      <RadioGroup {...args} name="position" required aria-describedby="position-hint" />
      <p id="position-hint">직급을 하나 선택한 후 제출하세요.</p>
      <button type="submit">제출</button>{" "}<button type="reset">초기화</button>
      <p role="status">{submitted ? `제출값: ${submitted}` : "아직 제출하지 않았습니다."}</p>
    </form>;
  },
};

export const ResetToDefault: Story = {
  render: (args) => <form><RadioGroup {...args} defaultValue="staff" /><button type="reset">기본값으로 초기화</button></form>,
};

export const WithFormField: Story = {
  render: (args) => <FormField invalid hasDescription hasMessage>
    <FormControl><RadioGroup {...args} required /></FormControl>
    <FormDescription>현재 직급을 선택하세요.</FormDescription>
    <FormMessage>직급 선택이 필요합니다.</FormMessage>
  </FormField>,
  parameters: { docs: { description: { story: "그룹 이름은 RadioGroup의 label(legend)로 지정합니다. FormLabel은 추가하지 않습니다. FormControl이 연결한 aria-describedby/aria-invalid는 fieldset에 유지됩니다. 각 Radio에는 개별적으로 지정한 접근성 속성만 적용됩니다." } } },
};

export const IndividualDescription: Story = {
  render: function IndividualDescriptionStory(args) {
    const id = useId();
    return <>
      <RadioGroup {...args} aria-describedby={`${id}-hint`} aria-invalid>
        <Radio value="staff" aria-describedby={`${id}-detail`}>사원</Radio>
        <Radio value="manager">과장</Radio>
      </RadioGroup>
      <p id={`${id}-hint`}>직급을 선택하세요.</p>
      <p id={`${id}-detail`}>사원 항목에만 연결된 설명입니다.</p>
    </>;
  },
};

export const ExternalFormReset: Story = {
  render: function ExternalFormResetStory(args) {
    const id = useId();
    return <>
      <form id={id}><button type="reset">기본값으로 초기화</button></form>
      <RadioGroup {...args} form={id} name="position" defaultValue="staff" />
    </>;
  },
  parameters: { docs: { description: { story: "form은 fieldset과 각 Radio를 외부 폼에 연결합니다. 비제어형 reset은 defaultValue로 돌아가며 onValueChange를 호출하지 않습니다." } } },
};

export const ControlledFormReset: Story = {
  render: function ControlledFormResetStory(args) {
    const [value, setValue] = useState("staff");
    return <form onReset={() => setValue("staff")}>
      <RadioGroup {...args} value={value} onValueChange={setValue} />
      <button type="reset">기본값으로 초기화</button>
      <p>선택값: {value}</p>
    </form>;
  },
  parameters: { docs: { description: { story: "제어형의 선택값은 부모가 소유합니다. 초기화하려면 부모의 onReset에서 value를 갱신하세요." } } },
};
