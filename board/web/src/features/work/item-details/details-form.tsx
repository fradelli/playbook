import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { Button } from "@fradelli/ui/button";
import { Card } from "@fradelli/ui/card";
import { LoadingRegion } from "@fradelli/ui/loading-region";
import { PendingButton } from "@fradelli/ui/pending-button";
import { Skeleton } from "@fradelli/ui/skeleton";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { listAssignees, type WorkItem } from "@/api/work";
import { SelectField } from "@/components/shared/select-field/select-field";
import { TextField } from "@/components/shared/text-field/text-field";
import { TextareaField } from "@/components/shared/textarea-field/textarea-field";
import { useItemChanges } from "../item-changes/item-changes-context";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { detailsSchema, type DetailsValues, getDetailsDefaults } from "./details-form.schema";

type DetailsFormProps = { item: WorkItem; onClose: () => void };

/** Edits who works on the item, where, and what comes next. After a conflict, it keeps what the person typed. */
export function DetailsForm({ item, onClose }: DetailsFormProps) {
  const { save } = useItemChanges();
  const { data: accounts, error, retry } = useRequest(listAssignees);
  const methods = useForm<DetailsValues>({
    resolver: zodResolver(detailsSchema),
    defaultValues: getDetailsDefaults(item),
  });
  const { errors, isSubmitting } = methods.formState;

  const submit = methods.handleSubmit(async ({ assigneeUsername, branch, nextAction }) => {
    const refusal = await save(item.summary, {
      kind: "details",
      assigneeUsername: assigneeUsername || null,
      branch: branch || null,
      nextAction: nextAction || null,
    });

    if (refusal) {
      methods.setError("root", { message: refusal });
    } else {
      onClose();
    }
  });

  if (error !== null) {
    return <LoadError subject="The accounts" onRetry={retry} />;
  }

  if (!accounts) {
    return (
      <LoadingRegion label="Loading the accounts">
        <Skeleton className="h-40 w-full" />
      </LoadingRegion>
    );
  }

  // The current assignee may have lost the right to receive items, and still stays until someone changes it.
  const { assigneeUsername: current } = item;
  const names = accounts.map(({ username, displayName }) => ({ value: username, label: `${displayName} (${username})` }));
  const options = [
    { value: "", label: "Nobody" },
    ...names,
    ...(current && !accounts.some(({ username }) => username === current)
      ? [{ value: current, label: item.summary.assignee ?? current }]
      : []),
  ];

  return (
    <FormProvider {...methods}>
      <Card surface="solid">
        <form noValidate aria-label="Details" onSubmit={(event) => void submit(event)} className="grid gap-4">
          {errors.root && (
            <Alert role="alert" variant="destructive">
              <AlertDescription>{errors.root.message}</AlertDescription>
            </Alert>
          )}
          <Controller
            name="assigneeUsername"
            render={({ field }) => (
              <SelectField label="Assignee" value={field.value as string} options={options} onChange={field.onChange} />
            )}
          />
          <TextField name="branch" label="Branch" autoComplete="off" spellCheck={false} />
          <TextareaField name="nextAction" label="Next action" description="Markdown works." />
          <div className="flex flex-wrap gap-2">
            <PendingButton type="submit" pending={isSubmitting} pendingLabel="Saving">
              Save details
            </PendingButton>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </FormProvider>
  );
}
