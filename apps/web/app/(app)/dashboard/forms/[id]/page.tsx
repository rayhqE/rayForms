"use client";

import { use, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { PlusIcon, Trash2Icon, PencilIcon } from "lucide-react";

import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import { Skeleton } from "~/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "~/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  useGetForm,
  useGetFields,
  useCreateField,
  useUpdateField,
  useDeleteField,
} from "~/hooks/api/form";

type FieldType = "TEXT" | "NUMBER" | "EMAIL" | "YES_NO" | "PASSWORD";

type FieldFormValues = {
  label: string;
  type: FieldType;
  description?: string;
  placeholder?: string;
  isRequired: boolean;
};

const FIELD_TYPES: FieldType[] = ["TEXT", "NUMBER", "EMAIL", "YES_NO", "PASSWORD"];

function AddFieldDialog({ formId }: { formId: string }) {
  const [open, setOpen] = useState(false);
  const { createFieldAsync, isPending } = useCreateField();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FieldFormValues>({ defaultValues: { type: "TEXT", isRequired: false } });

  const onSubmit = async (values: FieldFormValues) => {
    await createFieldAsync({ formId, ...values });
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon />
          Add Field
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a field</DialogTitle>
          <DialogDescription>Define a new field for this form.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-label">Label</FieldLabel>
              <Input
                id="field-label"
                placeholder="e.g. Full Name"
                {...register("label", { required: "Label is required", maxLength: { value: 100, message: "Max 100 characters" } })}
              />
              <FieldError errors={[errors.label]} />
            </Field>
            <Field>
              <FieldLabel>Type</FieldLabel>
              <Controller
                name="type"
                control={control}
                rules={{ required: "Type is required" }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      {FIELD_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError errors={[errors.type]} />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-description">Description</FieldLabel>
              <Input id="field-description" placeholder="Helper text (optional)" {...register("description")} />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-placeholder">Placeholder</FieldLabel>
              <Input id="field-placeholder" placeholder="Placeholder text (optional)" {...register("placeholder")} />
            </Field>
            <Field>
              <div className="flex items-center gap-2">
                <Controller
                  name="isRequired"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      id="field-required"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
                <FieldLabel htmlFor="field-required">Required</FieldLabel>
              </div>
            </Field>
          </FieldGroup>
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Adding…" : "Add Field"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type ExistingField = {
  id: string;
  label: string;
  type: FieldType;
  description?: string | null;
  placeholder?: string | null;
  isRequired: boolean;
  labelKey: string;
  index: string;
};

function EditFieldDialog({ field }: { field: ExistingField }) {
  const [open, setOpen] = useState(false);
  const { updateFieldAsync, isPending } = useUpdateField();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FieldFormValues>({
    defaultValues: {
      label: field.label,
      type: field.type,
      description: field.description ?? undefined,
      placeholder: field.placeholder ?? undefined,
      isRequired: field.isRequired,
    },
  });

  const onSubmit = async (values: FieldFormValues) => {
    await updateFieldAsync({ fieldId: field.id, ...values });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost">
          <PencilIcon className="h-4 w-4" />
          <span className="sr-only">Edit {field.label}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit field</DialogTitle>
          <DialogDescription>Update the field details.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="edit-label">Label</FieldLabel>
              <Input
                id="edit-label"
                {...register("label", { required: "Label is required", maxLength: { value: 100, message: "Max 100 characters" } })}
              />
              <FieldError errors={[errors.label]} />
            </Field>
            <Field>
              <FieldLabel>Type</FieldLabel>
              <Controller
                name="type"
                control={control}
                render={({ field: f }) => (
                  <Select value={f.value} onValueChange={f.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FIELD_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="edit-description">Description</FieldLabel>
              <Input id="edit-description" {...register("description")} />
            </Field>
            <Field>
              <FieldLabel htmlFor="edit-placeholder">Placeholder</FieldLabel>
              <Input id="edit-placeholder" {...register("placeholder")} />
            </Field>
            <Field>
              <div className="flex items-center gap-2">
                <Controller
                  name="isRequired"
                  control={control}
                  render={({ field: f }) => (
                    <Checkbox
                      id="edit-required"
                      checked={f.value}
                      onCheckedChange={f.onChange}
                    />
                  )}
                />
                <FieldLabel htmlFor="edit-required">Required</FieldLabel>
              </div>
            </Field>
          </FieldGroup>
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : "Save Changes"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function DeleteFieldButton({ fieldId, label }: { fieldId: string; label: string }) {
  const { deleteFieldAsync, isPending } = useDeleteField();

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive">
          <Trash2Icon className="h-4 w-4" />
          <span className="sr-only">Delete {label}</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete field?</AlertDialogTitle>
          <AlertDialogDescription>
            &ldquo;{label}&rdquo; will be permanently deleted. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => deleteFieldAsync({ fieldId })}
            disabled={isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function FieldsSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="rounded-lg border px-4 py-3">
          <Skeleton className="h-4 w-40" />
        </div>
      ))}
    </div>
  );
}

export default function FormBuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { form, isLoading: formLoading } = useGetForm(id);
  const { fields, isLoading: fieldsLoading } = useGetFields(id);

  return (
    <div className="flex flex-col gap-6 px-4 py-4 md:py-6 lg:px-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          {formLoading ? (
            <>
              <Skeleton className="h-7 w-48" />
              <Skeleton className="h-4 w-72" />
            </>
          ) : (
            <>
              <h1 className="text-2xl font-semibold">{form?.title ?? "Form Builder"}</h1>
              {form?.description && (
                <p className="text-muted-foreground text-sm">{form.description}</p>
              )}
            </>
          )}
        </div>
        <AddFieldDialog formId={id} />
      </div>

      {fieldsLoading ? (
        <FieldsSkeleton />
      ) : !fields || fields.length === 0 ? (
        <div className="rounded-lg border border-dashed py-16 text-center">
          <p className="text-muted-foreground text-sm">No fields yet. Add one to get started.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {fields.map((field) => (
            <div key={field.id} className="flex items-center justify-between rounded-lg border px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="font-medium">{field.label}</span>
                <Badge variant="secondary">{field.type}</Badge>
                {field.isRequired && (
                  <Badge variant="outline" className="text-xs">Required</Badge>
                )}
              </div>
              <div className="flex items-center gap-1">
                <EditFieldDialog field={field} />
                <DeleteFieldButton fieldId={field.id} label={field.label} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
