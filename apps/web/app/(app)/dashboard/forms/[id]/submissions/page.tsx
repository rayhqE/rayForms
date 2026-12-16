"use client";

import { use } from "react";

import { Skeleton } from "~/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { useGetFields, useGetFormSubmissions } from "~/hooks/api/form";

function TableSkeleton({ cols }: { cols: number }) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            {Array.from({ length: cols }).map((_, i) => (
              <TableHead key={i}>
                <Skeleton className="h-4 w-24" />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 4 }).map((_, r) => (
            <TableRow key={r}>
              {Array.from({ length: cols }).map((_, c) => (
                <TableCell key={c}>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default function SubmissionsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { fields, isLoading: fieldsLoading } = useGetFields(id);
  const { submissions, isLoading: submissionsLoading } = useGetFormSubmissions(id);

  const isLoading = fieldsLoading || submissionsLoading;

  const sortedFields = [...(fields ?? [])].sort((a, b) => a.index.localeCompare(b.index));

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 px-4 py-4 md:py-6 lg:px-6">
        <Skeleton className="h-7 w-40" />
        <TableSkeleton cols={4} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-4 md:py-6 lg:px-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Submissions</h1>
        <p className="text-muted-foreground text-sm">
          {submissions?.length ?? 0} response{submissions?.length !== 1 ? "s" : ""}
        </p>
      </div>

      {!submissions || submissions.length === 0 ? (
        <div className="rounded-lg border border-dashed py-16 text-center">
          <p className="text-muted-foreground text-sm">No submissions yet.</p>
        </div>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Submitted At</TableHead>
                {sortedFields.map((field) => (
                  <TableHead key={field.id}>{field.label}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.map((submission) => {
                const valueMap = new Map(
                  (submission.values ?? []).map((v) => [v.formFieldId, v.value]),
                );
                return (
                  <TableRow key={submission.id}>
                    <TableCell className="text-muted-foreground text-xs">
                      {submission.createdAt
                        ? new Date(submission.createdAt).toLocaleString()
                        : "—"}
                    </TableCell>
                    {sortedFields.map((field) => (
                      <TableCell key={field.id}>
                        {valueMap.get(field.id) ?? (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
