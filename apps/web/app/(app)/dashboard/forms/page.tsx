import { CreateFormDialog } from "~/components/create-form-dialog";

export default function FormsPage() {
  return (
    <div className="flex flex-col gap-4 px-4 py-4 md:py-6 lg:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Forms</h1>
        <CreateFormDialog />
      </div>
      <p className="text-muted-foreground">Your forms will appear here.</p>
    </div>
  );
}
