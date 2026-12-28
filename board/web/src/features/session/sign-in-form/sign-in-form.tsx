import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { PendingButton } from "@fradelli/ui/pending-button";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { TextField } from "@/components/shared/text-field/text-field";
import { useSession } from "../session-context";
import { getErrorMessage } from "../session.utils";
import { signInDefaults, signInSchema, type SignInValues } from "./sign-in-form.schema";

export function SignInForm() {
  const { signInAndLoad } = useSession();
  const methods = useForm<SignInValues>({ resolver: zodResolver(signInSchema), defaultValues: signInDefaults });
  const { errors, isSubmitting } = methods.formState;

  const submit = methods.handleSubmit(async ({ username, password }) => {
    try {
      await signInAndLoad(username, password);
    } catch (error) {
      methods.setError("root", { message: getErrorMessage(error) });
    }
  });

  return (
    <FormProvider {...methods}>
      <form noValidate onSubmit={(event) => void submit(event)} className="grid gap-4">
        {errors.root && (
          <Alert role="alert" variant="destructive">
            <AlertDescription>{errors.root.message}</AlertDescription>
          </Alert>
        )}
        <TextField name="username" label="Username" autoComplete="username" autoCapitalize="none" spellCheck={false} />
        <TextField name="password" label="Password" type="password" autoComplete="current-password" />
        <PendingButton type="submit" pending={isSubmitting} pendingLabel="Signing in">
          Sign in
        </PendingButton>
      </form>
    </FormProvider>
  );
}
