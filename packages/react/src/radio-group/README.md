# RadioGroup

기존 native input/label 기반 `Radio`를 조합하는 그룹입니다.

```tsx
import { Radio, RadioGroup } from "@lemoncabinet-ui/react";
import "@lemoncabinet-ui/react/styles.css";

<RadioGroup label="직급" name="position" defaultValue="staff">
  <Radio value="staff">사원</Radio>
  <Radio value="manager">과장</Radio>
</RadioGroup>
```

| API | 의미 / 기본값 |
| --- | --- |
| `label: ReactNode` | 필수 그룹 이름. native `legend`로 렌더링 |
| `name?: string` | 폼 필드명. 생략하면 `useId` 기반 고유 이름 생성 |
| `value?: string` | 제어형 선택값. 부모가 `onValueChange`에서 갱신 |
| `defaultValue?: string` | 비제어형 초기 선택값. 생략하면 미선택 |
| `onValueChange?: (value: string) => void` | 사용자가 다른 항목을 선택할 때 호출 |
| `disabled?: boolean` | 그룹 전체 비활성화. 기본 `false` |
| `required?: boolean` | native 폼 필수 선택 검증. 기본 `false` |
| `size?: "sm" \| "md"` | 항목 기본 크기. 기본 `md`, 개별 Radio에서 재정의 가능 |
| `orientation?: "horizontal" \| "vertical"` | 시각적 배치. 기본 `vertical` |
| 나머지 fieldset props | `ref`, `form`, `id`, `className`, ARIA, DOM 이벤트 등 |

## 상태와 항목 규칙

- 그룹 안의 각 Radio에는 고유한 문자열 `value`를 지정합니다.
- `value`와 `defaultValue`를 혼용하거나 마운트 후 제어형/비제어형 모드를 전환하지 않습니다.
- 그룹의 `name`과 선택 상태가 우선합니다. 개별 Radio에는 `name`, `checked`, `defaultChecked`를 지정하지 않습니다.
- 비제어형에서는 그룹 내부 상태로 선택을 관리합니다. `form.reset()`과 reset 버튼은 기본값을 복원하며 `onValueChange`를 호출하지 않습니다. 취소된 reset 이벤트는 선택을 유지합니다.
- 제어형은 폼 reset 후에도 부모의 현재 `value`를 유지합니다. 초기화가 필요하면 부모의 `onReset`에서 상태를 초기값으로 변경합니다. reset 자체는 `onValueChange`를 호출하지 않습니다.
- 그룹 `disabled`/`required`는 항목의 `false`로 해제할 수 없습니다. 개별 항목의 추가 비활성화/필수 설정은 유지됩니다.
- 개별 Radio의 `onChange` 이후 그룹 `onValueChange`가 호출됩니다. fieldset의 native `onChange`도 별도로 사용할 수 있습니다.
- Radio 단독 사용 API와 input ref는 유지됩니다. RadioGroup의 ref는 fieldset을 가리킵니다.

## 접근성과 폼

`fieldset/legend`와 같은 `name`을 가진 native radio를 사용합니다. 화살표, Tab, Space 동작은 브라우저가 담당하며 `orientation`은 키보드 동작을 제한하지 않습니다. 필수 검증과 폼 제출도 native input이 담당합니다. 외부 폼을 사용할 때 그룹의 `form`을 각 input에도 전달합니다.

그룹의 `aria-describedby`와 `aria-invalid`는 `fieldset`에만 연결됩니다. 각 Radio input에는 개별적으로 지정한 접근성 속성만 유지되며, 그룹 설명·오류를 복제하거나 개별 값을 덮어쓰지 않습니다. `FormField`의 `FormControl`로 감싸 그룹 설명·오류를 연결할 수 있습니다. 이름은 `label`로 제공하고, fieldset을 대상으로 하는 `FormLabel`은 추가하지 않습니다.

그룹에는 선택 항목과 그 레이아웃을 배치하세요. 서로 독립된 그룹에는 서로 다른 명시적 `name`을 사용하거나 자동 생성을 사용하세요.
