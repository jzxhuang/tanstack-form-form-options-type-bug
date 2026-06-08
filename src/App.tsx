import { useForm } from '@tanstack/react-form'
import { reproFormOptions } from './form-options'

export function App() {
  const form = useForm(reproFormOptions)

  return (
    <main>
      <h1>TanStack Form TS4023 repro</h1>
      <p>
        The app code is intentionally tiny. The bug appears when TypeScript tries
        to emit declarations for the exported formOptions object in
        <code> src/form-options.ts</code>.
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          form.handleSubmit()
        }}
      >
        <form.Field
          name="country"
          children={(field) => (
            <label>
              Country
              <input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            </label>
          )}
        />
      </form>
    </main>
  )
}
