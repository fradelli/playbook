import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { PendingButton } from "@fradelli/ui/pending-button";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { TextField } from "@/components/shared/text-field/text-field";
import { useSession } from "../session-context";
import { getErrorMessage } from "../session.utils";
import { setPasswordDefaults, setPasswordSchema, type SetPasswordValues } from "./set-password-form.schema";

type SetPasswordFormProps = { token: string; onPasswordSet: () => void };

export function SetPasswordForm({ token, onPasswordSet }: SetPasswordFormProps) {
  const { setPasswordAndReload } = useSession();
  const methods = useForm<SetPasswordValues>({
    resolver: zodResolver(setPasswordSchema),
    defaultValues: setPasswordDefaults,
  });
  const { errors, isSubmitting } = methods.formState;

  const submit = methods.handleSubmit(async ({ password }) => {
    try {
      await setPasswordAndReload(token, password);
      onPasswordSet();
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
        <TextField
          name="password"
          label="New password"
          description="Use 12 to 128 characters."
          type="password"
          autoComplete="new-password"
        />
        <TextField name="confirmation" label="Repeat the password" type="password" autoComplete="new-password" />
        <PendingButton type="submit" pending={isSubmitting} pendingLabel="Saving">
          Set password
        </PendingButton>
      </form>
    </FormProvider>
  );
}
