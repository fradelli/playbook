# Forms with react-hook-form and Zod

Applies to every React form built with react-hook-form and a Zod schema, in any Fradelli project. A form that posts to a Server Action without react-hook-form follows its stack profile instead. Written for react-hook-form 7, `@hookform/resolvers` 5, and Zod 4. Where the [react-hook-form documentation](https://react-hook-form.com/docs) disagrees with this standard, the documentation wins.

## Form and provider

- Create one `useForm` per form, in the form's root component.
- Pass the whole return of `useForm` to `<FormProvider {...methods}>`, never selected methods.
- Use one `FormProvider` per form and never nest one inside another. No child component calls `useForm`.
- Place two forms on one page side by side, never one inside the other.
- Inside the provider, call `useController`, `useWatch`, `useFormState`, and `useFieldArray` without `control`.
- Type every `useFormContext<FormValues>()` call, because without the type TypeScript accepts field names that do not exist.

## Schema and types

- Derive the form types from the schema: `z.input` for the field values and `z.output` for the submitted values, as in `useForm<FormInput, unknown, FormOutput>`.
- Declare every field of the form in the schema, because the resolver returns the parsed output and Zod drops keys that the schema does not declare.
- Keep every validation in the schema, and show the message the schema returns. Do not validate in the submit handler or write error text in the component.
- Build a schema that needs translated messages with a function that receives the messages, and memoize it with `useMemo`.
- Give `defaultValues` for every field, so no field switches from uncontrolled to controlled and `reset` restores the whole form.
- Start a choice with no selection (a radio group, a select) as `undefined`, not `null`, when its schema uses `z.enum` or `.nullable()`: `null` passes `.nullable()`, and a message written for a missing value (`issue.input === undefined`) does not apply to `null`.

## Fields

- Connect a native input with `register`.
- Connect a control that is not a native input (radio group, counter, upload, custom select) with `useController({ name })` inside its own component. Do not pair `setValue` with `clearErrors` by hand.
- When a control repeats for each item of a list, extract it into a component that receives the item and calls the hook. The `map` renders only that component, because a hook cannot run inside a loop.
- Never copy a form value into `useState`.
- Read a value for rendering with `useWatch({ name })` in the component that renders it, and read a value inside a handler with `getValues`. Do not call `watch`, which re-renders the whole form.
- Read errors with `useFormState({ name })` in the component that shows them, so only that component re-renders.
- Always pass the field name to `setValue`, `clearErrors`, `setError`, and `resetField`. `clearErrors()` without a name clears the errors of the whole form.
- Call `reset` after the first render only inside a `useEffect` that depends on `[reset]`, never on the whole `methods` object.
- Keep the `name` attribute that `register` writes (`company.email`). react-hook-form finds the field by it, and end-to-end tests that query fields by name need the full path.
- Decide which conditional fields appear in one function, and use that function in the component, the schema, and the submit.
- When one message covers a group of fields, give every field of the group the same message in the schema and show the first message present.
- When a rule on one field depends on several fields, call `trigger('<group key>')` after any of them changes while the group key has an error.

## Step forms

- Keep all steps in one `useForm` and one schema. Group the values of each step under its own key, such as `{ company: {...}, delivery: {...} }`.
- Validate the open step with `await trigger('<step key>')` before moving to the next one. Call `handleSubmit` only on the last step.
- Set `mode: 'onTouched'` in a step form. `trigger` does not mark the form as submitted, so with the default `onSubmit` mode a field shown with an error does not revalidate while the user types.
- Put a rule that crosses steps on the root schema, with the `path` of the field that shows the error and a `when` that checks only the fields the rule reads. Zod 4 skips an object refinement when any field of the object fails its type, such as an empty `z.enum` in a later step, unless `when` says the fields it reads are valid.
- Keep the steps in one configuration (id, value key, and the condition that shows the step). The next step is the next visible one.
- Convert the values to the API format once, on submit, from the parsed output of the full schema.
- Handle a failed request inside the submit handler and show the error; never leave the submit promise rejected.

```ts
const crossStepFields = z.object({
  account: z.object({ plan: z.enum(['free', 'business']) }),
  company: z.object({ taxId: z.string() }),
});

const schema = z
  .object({
    account: z.object({ plan: z.enum(['free', 'business']) }),
    company: z.object({ taxId: z.string().trim() }),
    delivery: z.object({ method: z.enum(['pickup', 'courier']) }),
  })
  .refine((values) => values.account.plan !== 'business' || values.company.taxId !== '', {
    message: 'Tax ID is required for a business plan',
    path: ['company', 'taxId'],
    when: (payload) => crossStepFields.safeParse(payload.value).success,
  });
```

## Files

- Keep the schema, types, default values, step configuration, and API conversion of a form in files that import no component, next to the form. They run in unit tests without a browser.

## Tests

- Test that `defaultValues` has every key of the schema and no other key.
- Test each step and each cross-step rule with `safeParse`, on values built from `defaultValues`.
- Test the step configuration for every combination of values that changes the path.
- Test the API body built on submit against an object written by hand, field by field.
- Share one fake translation function across the schema tests, and load the real messages in the component tests.
- Cover what the user sees (errors while typing, moving between steps) with the project's component or end-to-end tests.
