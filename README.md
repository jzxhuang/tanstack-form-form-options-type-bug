# TanStack Form `formOptions` listener declaration emit repro

Minimal React + TypeScript repro for a TanStack Form typing/declaration-emission issue in `@tanstack/react-form@1.33.0`.

## What this demonstrates

When an exported `formOptions(...)` value includes `listeners` and TypeScript is configured in a way that emits declarations, the inferred exported type references TanStack Form's internal `FormListenersPropsField` type. Since that type is not exported by `@tanstack/react-form`, TypeScript cannot name the inferred type in the generated `.d.ts` file.

This repro does **not** set `declaration: true` explicitly. It only sets `composite: true`, which is enough to reproduce the issue because composite TypeScript projects emit declarations by default. A stock Vite React TS app with `noEmit: true` does not surface this failure because TypeScript never has to serialize the exported inferred type into a declaration file.

## Repro steps

```sh
npm install
npm run typecheck:repro
```

## Expected result

TypeScript should emit declarations for `src/form-options.ts` successfully.

## Actual result

TypeScript fails while emitting declarations for the exported `reproFormOptions` value:

```text
src/form-options.ts(12,14): error TS4023: Exported variable 'reproFormOptions' has or is using name 'FormListenersPropsField' from external module ".../node_modules/@tanstack/form-core/dist/esm/FormApi" but cannot be named.
```

## Relevant code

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

## Notes from issue search

Before creating this repro, I searched TanStack Form issues and discussions for:

- `FormListenersPropsField`
- `TS4023`
- `cannot be named`
- `formOptions listeners`
- `Exported variable @tanstack/react-form`

I did not find an existing issue/discussion for this exact `formOptions` + `listeners` + declaration emit failure. The closest existing issue was [#1646](https://github.com/TanStack/form/issues/1646), but that reports TS2742 for `useAppForm` in an Nx monorepo and appears to be a different failure mode.
