import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { AlertDialogCancel, AlertDialogFooter } from "@fradelli/ui/alert-dialog";
import { Button } from "@fradelli/ui/button";
import { LoadingRegion } from "@fradelli/ui/loading-region";
import { PendingButton } from "@fradelli/ui/pending-button";
import { Skeleton } from "@fradelli/ui/skeleton";
import { zodResolver } from "@hookform/resolvers/zod";
import { type FormEvent, type ReactNode, useCallback, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { getWorkItem, type ItemChange, type WorkItem, type WorkItemPriority, type WorkItemSummary } from "@/api/work";
import { SelectField } from "@/components/shared/select-field/select-field";
import { TextareaField } from "@/components/shared/textarea-field/textarea-field";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { PRIORITY_LABEL } from "../work.constants";
import { count } from "../work.utils";
import {
  blockDefaults,
  blockSchema,
  type BlockValues,
  getResultDefaults,
  resultSchema,
  type ResultValues,
} from "./change-forms.schema";
import { PRIORITIES } from "./item-changes.utils";

/** Adds to the change what the form asked for. Returns the text of a refusal. */
type Submit = (values: Partial<Extract<ItemChange, { kind: "status" }>>) => Promise<string | null>;

type FormLayoutProps = {
  refusal?: string;
  isSaving: boolean;
  submitLabel: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
};

function FormLayout({ refusal, isSaving, submitLabel, onSubmit, children }: FormLayoutProps) {
  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4">
      {refusal && (
        <Alert role="alert" variant="destructive">
          <AlertDescription>{refusal}</AlertDescription>
        </Alert>
      )}
      {children}
      <AlertDialogFooter>
        <AlertDialogCancel asChild>
          <Button variant="outline">Cancel</Button>
        </AlertDialogCancel>
        <PendingButton type="submit" pending={isSaving} pendingLabel="Saving">
          {submitLabel}
        </PendingButton>
      </AlertDialogFooter>
    </form>
  );
}

function LoadedResultForm({ item, onSubmit }: { item: WorkItem; onSubmit: Submit }) {
  const methods = useForm<ResultValues>({
    resolver: zodResolver(resultSchema),
    defaultValues: getResultDefaults(item.result),
  });
  const { errors, isSubmitting } = methods.formState;
  const open = item.checklist.filter((entry) => !entry.isChecked);
  const submit = methods.handleSubmit(async ({ result }) => {
    const refusal = await onSubmit({ result });
    if (refusal) methods.setError("root", { message: refusal });
  });

  return (
    <FormProvider {...methods}>
      <FormLayout
        refusal={errors.root?.message}
        isSaving={isSubmitting}
        submitLabel="Move to Done"
        onSubmit={(event) => void submit(event)}
      >
        {open.length > 0 && (
          <Alert variant="warning">
            <AlertDescription>{count(open.length, "subtask or criterion is", "subtasks or criteria are")} not checked.</AlertDescription>
          </Alert>
        )}
        <TextareaField name="result" label="Result" description="What was delivered, with links. Markdown works." rows={6} />
      </FormLayout>
    </FormProvider>
  );
}

/** Asks for the result, starting from the one that the item already has. */
export function ResultForm({ item, onSubmit }: { item: WorkItemSummary; onSubmit: Submit }) {
  const load = useCallback(() => getWorkItem(item.key), [item.key]);
  const { data, error, retry } = useRequest(load);

  if (error !== null) {
    return <LoadError subject="The item" onRetry={retry} />;
  }

  if (!data) {
    return (
      <LoadingRegion label="Loading the item">
        <Skeleton className="h-40 w-full" />
      </LoadingRegion>
    );
  }

  return <LoadedResultForm item={data} onSubmit={onSubmit} />;
}

export function BlockForm({ onSubmit }: { onSubmit: Submit }) {
  const methods = useForm<BlockValues>({ resolver: zodResolver(blockSchema), defaultValues: blockDefaults });
  const { errors, isSubmitting } = methods.formState;
  const submit = methods.handleSubmit(async (block) => {
    const refusal = await onSubmit({ block });
    if (refusal) methods.setError("root", { message: refusal });
  });

  return (
    <FormProvider {...methods}>
      <FormLayout
        refusal={errors.root?.message}
        isSaving={isSubmitting}
        submitLabel="Move to Blocked"
        onSubmit={(event) => void submit(event)}
      >
        <TextareaField name="reason" label="Reason" description="Why the item cannot go on." />
        <TextareaField name="action" label="Action" description="What someone must do." />
      </FormLayout>
    </FormProvider>
  );
}

export function PriorityForm({ onSubmit }: { onSubmit: Submit }) {
  const [priority, setPriority] = useState<WorkItemPriority>("p2");
  const [refusal, setRefusal] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const submit = async () => {
    setIsSaving(true);
    setRefusal(await onSubmit({ priority }));
    setIsSaving(false);
  };

  return (
    <FormLayout
      refusal={refusal ?? undefined}
      isSaving={isSaving}
      submitLabel="Open again"
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <SelectField
        label="Priority"
        value={priority}
        options={PRIORITIES.map((value) => ({ value, label: PRIORITY_LABEL[value] }))}
        onChange={setPriority}
      />
    </FormLayout>
  );
}

/** Asks to raise the items that this one depends on. */
export function RaiseForm({ onSubmit }: { onSubmit: () => Promise<string | null> }) {
  const [refusal, setRefusal] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const submit = async () => {
    setIsSaving(true);
    setRefusal(await onSubmit());
    setIsSaving(false);
  };

  return (
    <FormLayout
      refusal={refusal ?? undefined}
      isSaving={isSaving}
      submitLabel="Raise them too"
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      {null}
    </FormLayout>
  );
}
