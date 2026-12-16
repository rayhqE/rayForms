"use client";

import {
  IconFileDescription,
  IconInbox,
  IconTrendingUp,
  IconClock,
} from "@tabler/icons-react";

import { Badge } from "~/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { useListForms } from "~/hooks/api/form";

export function SectionCards() {
  const { forms, isLoading } = useListForms();

  const totalForms = forms?.length ?? 0;

  const recentForms =
    forms?.filter((f) => {
      if (!f.createdAt) return false;
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(f.createdAt) >= weekAgo;
    }).length ?? 0;

  const latestUpdated = forms?.reduce<Date | null>((latest, f) => {
    if (!f.updatedAt) return latest;
    const d = new Date(f.updatedAt);
    return !latest || d > latest ? d : latest;
  }, null);

  const lastActivityLabel = latestUpdated
    ? latestUpdated.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "—";

  return (
    <div className="*:data-[slot=card]:shadow-[4px_4px_0px_black] grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {/* Total Forms */}
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <IconFileDescription className="size-4" /> Total Forms
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {isLoading ? "—" : totalForms}
          </CardTitle>
          <CardAction>
            <Badge variant="secondary">
              <IconTrendingUp />
              {recentForms} this week
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="font-medium">Forms you&apos;ve built</div>
          <div className="text-muted-foreground">Across your workspace</div>
        </CardFooter>
      </Card>

      {/* Total Submissions — placeholder until analytics endpoint */}
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <IconInbox className="size-4" /> Total Submissions
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            —
          </CardTitle>
          <CardAction>
            <Badge variant="outline">Coming soon</Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="font-medium">Responses across all forms</div>
          <div className="text-muted-foreground">Aggregate analytics in progress</div>
        </CardFooter>
      </Card>

      {/* Completion Rate — placeholder */}
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <IconTrendingUp className="size-4" /> Completion Rate
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            —
          </CardTitle>
          <CardAction>
            <Badge variant="outline">Coming soon</Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="font-medium">Submissions ÷ views</div>
          <div className="text-muted-foreground">Requires view tracking</div>
        </CardFooter>
      </Card>

      {/* Last Activity */}
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <IconClock className="size-4" /> Last Activity
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {isLoading ? "—" : lastActivityLabel}
          </CardTitle>
          <CardAction>
            <Badge variant="secondary">
              {totalForms > 0 ? "Active" : "No forms yet"}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="font-medium">Most recent form update</div>
          <div className="text-muted-foreground">Across your workspace</div>
        </CardFooter>
      </Card>
    </div>
  );
}
