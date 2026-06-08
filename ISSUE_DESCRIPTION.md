# TanStack Form issue draft

## Suggested issue title

```text
[react-form] Exported formOptions with listeners fails declaration emit: FormListenersPropsField cannot be named
```

## Describe the bug

When exporting an inferred `formOptions(...)` value that includes `listeners`, TypeScript fails during declaration emit with `TS4023`.

The inferred exported type references TanStack Form's internal `FormListenersPropsField` type from `@tanstack/form-core/dist/esm/FormApi`. Since that type is not publicly exported/nameable, TypeScript cannot serialize the exported `formOptions(...)` value into a `.d.ts` file.

This can happen even without explicitly setting `declaration: true`. For example, `composite: true` is enough to reproduce because composite TypeScript projects emit declarations by default.

Minimal failing code:

```ts
import { formOptions } from '@tanstack/react-form'

export const reproFormOptions = formOptions({
  defaultValues: {
    country: '',
    province: '',
  },
  listeners: {
    onChange: ({ formApi }) => {
      formApi.setFieldValue('province', '')
    },
  },
})
```

The error is:

```text
src/form-options.ts(12,14): error TS4023: Exported variable 'reproFormOptions' has or is using name 'FormListenersPropsField' from external module ".../node_modules/.pnpm/@tanstack+form-core@1.33.0/node_modules/@tanstack/form-core/dist/esm/FormApi" but cannot be named.
```

## Your minimal, reproducible example

```text
https://github.com/jzxhuang/tanstack-form-form-options-type-bug
```

## Steps to reproduce

```sh
git clone https://github.com/jzxhuang/tanstack-form-form-options-type-bug.git
cd tanstack-form-form-options-type-bug
pnpm install
pnpm typecheck:repro
```

The repro uses this minimal `tsconfig.app.json`:

```json
{
  "compilerOptions": {
    "composite": true,
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

## Expected behavior

TypeScript should be able to emit declarations for an exported `formOptions(...)` value that uses form `listeners`.

In particular, the inferred public type of `formOptions(...)` should not require consumers' declaration emit to name an internal, non-exported TanStack Form type.

## How often does this bug happen?

```text
Every time
```

## Screenshots or Videos

```text
N/A
```

## Platform

```text
- OS: macOS 26.4.1
- Browser: N/A — TypeScript/compiler issue
- Node: v24.14.0
- Package manager: pnpm 10.11.0
```

## TanStack Form adapter

```text
react-form
```

## TanStack Form version

```text
@tanstack/react-form 1.33.0
```

## TypeScript version

```text
Reproduces with TypeScript 6.0.3.

Also verified with TypeScript 5.8.3 using:

pnpm --package typescript@5.8.3 dlx tsc -p tsconfig.app.json --pretty false --noEmitOnError
```

## Additional context

This appears to be a declaration-emission/public-type leak involving `FormListenersPropsField`.

A stock Vite React TypeScript app with `noEmit: true` does not surface the issue because TypeScript never has to serialize the exported inferred type. The failure appears when TypeScript is configured in a way that emits declarations, such as `composite: true`.

I searched existing TanStack Form issues/discussions for:

- `FormListenersPropsField`
- `TS4023`
- `cannot be named`
- `formOptions listeners`
- `Exported variable @tanstack/react-form`

I did not find an existing report for this exact `formOptions` + `listeners` + declaration emit failure. The closest issue I found was #1646, but that appears to be a different failure mode: TS2742 involving `useAppForm` in an Nx monorepo.
