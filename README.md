# Lemon Cabinet

Lemon Cabinet is a React design system focused on reusable UI components,
design tokens, and consistent frontend implementation.

The project provides a small, reusable foundation for building React interfaces
with shared design tokens and accessible UI components.

## Packages

Lemon Cabinet currently provides two public packages.

### `@lemoncabinet-ui/tokens`

Shared design tokens for Lemon Cabinet.

```bash
pnpm add @lemoncabinet-ui/tokens
```

Import the generated CSS variables once in your application:

```ts
import '@lemoncabinet-ui/tokens/tokens.css';
```

The token package provides shared values for:

- colors
- spacing
- radius
- typography

Design tokens are maintained as the source of truth and distributed as
JavaScript, TypeScript declarations, and CSS custom properties.

---

### `@lemoncabinet-ui/react`

Reusable React components built on Lemon Cabinet design tokens.

```bash
pnpm add @lemoncabinet-ui/react @lemoncabinet-ui/tokens
```

Import the token and component styles once in your application entry point:

```ts
import '@lemoncabinet-ui/tokens/tokens.css';
import '@lemoncabinet-ui/react/styles.css';
```

Then import and use components:

```tsx
import { Button, TextField } from '@lemoncabinet-ui/react';

export function Example() {
  return (
    <>
      <TextField label='Name' placeholder='Enter your name' />

      <Button>Save</Button>
    </>
  );
}
```

## Components

The current `@lemoncabinet-ui/react` package includes:

- Button
- Input
- TextField
- Checkbox
- Radio
- Switch
- Dialog

## Dialog Example

Lemon Cabinet Dialog is built on Radix UI primitives.

```tsx
import {
  Button,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@lemoncabinet-ui/react';

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant='secondary'>Open Dialog</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogTitle>Example Dialog</DialogTitle>

        <DialogDescription>This is a Lemon Cabinet dialog.</DialogDescription>

        <DialogClose asChild>
          <Button>Close</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
```

## Design Principles

Lemon Cabinet follows a small set of implementation principles.

### Native semantics first

Use native HTML behavior whenever possible instead of recreating browser
behavior with custom JavaScript.

### Accessible by default

Components preserve semantic relationships and accessibility attributes such as
labels, descriptions, validation states, and interactive roles.

### Token-driven styling

Shared visual values are defined by design tokens and consumed through CSS
custom properties.

### Public API over internal implementation

Component APIs expose meaningful behavior without requiring consumers to depend
on internal markup or implementation details.

### Composable components

Components are designed to work together while remaining independently reusable.

## Component API Conventions

Lemon Cabinet follows these conventions across components:

- `className` targets the component's public visual root.
- `ref` targets the primary interactive native element where applicable.
- Lemon Cabinet options such as size and variant are exposed through component props.
- Native states use native HTML state and accessibility semantics.
- Radix-based components use Radix primitives for complex interaction behavior.

## Project Structure

```text
lemoncabinet/
├─ apps/
│  └─ docs/
├─ packages/
│  ├─ tokens/
│  └─ react/
├─ .changeset/
├─ .github/
│  └─ workflows/
├─ package.json
└─ pnpm-workspace.yaml
```

### `packages/tokens`

Contains Lemon Cabinet design tokens and generates the distributable token CSS.

### `packages/react`

Contains reusable React components, component styles, tests, and Storybook stories.

### `apps/docs`

Documentation application for developing and reviewing Lemon Cabinet components.

## Development

Lemon Cabinet uses a pnpm workspace.

Install dependencies from the repository root:

```bash
pnpm install
```

Run the complete validation pipeline:

```bash
pnpm check
```

This runs the workspace type checking, tests, and production builds.

### Type Check

```bash
pnpm typecheck
```

### Tests

```bash
pnpm test
```

### Build

```bash
pnpm build
```

### Storybook

Run Storybook for the React package:

```bash
pnpm --filter @lemoncabinet-ui/react storybook
```

Build Storybook:

```bash
pnpm --filter @lemoncabinet-ui/react build-storybook
```

## Release Workflow

Lemon Cabinet uses Changesets for package versioning.

For changes after the initial `0.1.0` release, create a changeset:

```bash
pnpm changeset
```

Apply pending version changes:

```bash
pnpm version-packages
```

Run validation before publishing:

```bash
pnpm check
```

Publish the packages:

```bash
pnpm release
```

## Published Packages

Current release:

| Package                   | Version |
| ------------------------- | ------- |
| `@lemoncabinet-ui/tokens` | `0.1.0` |
| `@lemoncabinet-ui/react`  | `0.1.0` |

Both packages are published as public npm packages.

## Tech Stack

- React
- TypeScript
- Vite
- pnpm
- Vitest
- Testing Library
- Storybook
- Sass
- Radix UI
- Changesets

## Browser Consumption

A consumer application should import both the token CSS and React component CSS:

```ts
import '@lemoncabinet-ui/tokens/tokens.css';
import '@lemoncabinet-ui/react/styles.css';
```

Components can then be imported directly from the React package:

```tsx
import {
  Button,
  Input,
  TextField,
  Checkbox,
  Radio,
  Switch,
  Dialog,
} from '@lemoncabinet-ui/react';
```

## Status

Lemon Cabinet is currently in its initial `0.1.x` development stage.

The `0.1.0` release establishes the initial foundation:

- design token package
- React component package
- seven core components
- accessibility-oriented component APIs
- Storybook documentation
- component tests
- production package builds
- npm distribution
- CI validation
- Changesets-based versioning

## License

ISC
