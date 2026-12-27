"use client";

import Link from "next/link";
import { IconDotsVertical, IconExternalLink } from "@tabler/icons-react";
import { formatDistanceToNow } from "date-fns";

import { useListForms } from "~/hooks/api/form";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { Skeleton } from "~/components/ui/skeleton";
import { Badge } from "~/components/ui/badge";
import { CreateFormDialog } from "~/components/create-form-dialog";

export function FormsOverviewTable() {
  const { forms, isLoading } = useListForms();

  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Your Forms</h2>
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Loading…" : `${forms?.length ?? 0} form${forms?.length !== 1 ? "s" : ""} total`}
          </p>
        </div>
        <CreateFormDialog redirectOnCreate />
      </div>

      <div className="overflow-hidden rounded-xl border-2 border-black shadow-[4px_4px_0px_black]">
        <Table>
          <TableHeader className="bg-secondary">
            <TableRow className="border-b-2 border-black">
              <TableHead className="font-bold text-foreground">Form Name</TableHead>
              <TableHead className="font-bold text-foreground">Description</TableHead>
              <TableHead className="font-bold text-foreground">Status</TableHead>
              <TableHead className="font-bold text-foreground">Created</TableHead>
              <TableHead className="font-bold text-foreground">Last Updated</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-56" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell />
                </TableRow>
              ))
            ) : !forms || forms.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <p className="text-muted-foreground text-sm">No forms yet.</p>
                    <CreateFormDialog redirectOnCreate />
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              forms.map((form) => (
                <TableRow key={form.id} className="group">
                  <TableCell className="font-semibold">
                    <Link
                      href={`/dashboard/forms/${form.id}`}
                      className="hover:underline underline-offset-2"
                    >
                      {form.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-xs truncate text-sm">
                    {form.description ?? <span className="italic">No description</span>}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="border-2 border-black shadow-[2px_2px_0px_black] text-xs">
                      Active
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {form.createdAt
                      ? formatDistanceToNow(new Date(form.createdAt), { addSuffix: true })
                      : "—"}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {form.updatedAt
                      ? formatDistanceToNow(new Date(form.updatedAt), { addSuffix: true })
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 opacity-0 group-hover:opacity-100"
                        >
                          <IconDotsVertical className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/forms/${form.id}`}>
                            Edit Builder
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/forms/${form.id}/submissions`}>
                            View Submissions
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/form/${form.id}`} target="_blank">
                            <IconExternalLink className="size-4" />
                            Open Public Form
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
