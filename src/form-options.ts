import { formOptions } from '@tanstack/react-form'

export type ReproFormValues = {
  country: string
  province: string
}

// This exported inferred value is the repro.
// With declaration emit enabled, @tanstack/react-form@1.33.0 exposes an
// inferred type path that references its internal, non-exported
// FormListenersPropsField type, so TypeScript cannot write a .d.ts for it.
export const reproFormOptions = formOptions({
  defaultValues: {
    country: '',
    province: '',
  } satisfies ReproFormValues,
  listeners: {
    onChange: ({ formApi }) => {
      formApi.setFieldValue('province', '')
    },
  },
})
