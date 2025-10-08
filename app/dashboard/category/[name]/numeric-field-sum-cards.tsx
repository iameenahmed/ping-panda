"use client";

import type { AppRouter } from "@/trpc/routers/_app";
import { Card } from "@/components/ui/card";
import { isAfter, isToday, startOfMonth, startOfWeek } from "date-fns";
import { BarChart } from "lucide-react";
import { useMemo } from "react";
import { inferProcedureOutput } from "@trpc/server";

type NumericFieldSumCardsProps = {
  data:
    | inferProcedureOutput<AppRouter["category"]["getEventsByCategoryName"]>
    | undefined;
  activeTab: "today" | "week" | "month";
};

export const NumericFieldSumCards = ({
  data,
  activeTab,
}: NumericFieldSumCardsProps) => {
  const numericFieldSums = useMemo(() => {
    if (!data?.events || data.events.length === 0) return {};

    const sums: Record<
      string,
      {
        total: number;
        thisWeek: number;
        thisMonth: number;
        today: number;
      }
    > = {};

    const now = new Date();
    const weekStart = startOfWeek(now, { weekStartsOn: 0 });
    const monthStart = startOfMonth(now);

    data.events.forEach((event) => {
      const eventDate = event.createdAt;

      Object.entries(event.fields as object).forEach(([field, value]) => {
        if (typeof value === "number") {
          if (!sums[field]) {
            sums[field] = { total: 0, thisWeek: 0, thisMonth: 0, today: 0 };
          }

          sums[field].total += value;

          if (
            isAfter(eventDate, weekStart) ||
            eventDate.getTime() === weekStart.getTime()
          ) {
            sums[field].thisWeek += value;
          }

          if (
            isAfter(eventDate, monthStart) ||
            eventDate.getTime() === monthStart.getTime()
          ) {
            sums[field].thisMonth += value;
          }

          if (isToday(eventDate)) {
            sums[field].today += value;
          }
        }
      });
    });

    return sums;
  }, [data?.events]);

  if (Object.keys(numericFieldSums).length === 0) return null;

  return Object.entries(numericFieldSums).map(([field, sums]) => {
    const relevantSum =
      activeTab === "today"
        ? sums.today
        : activeTab === "week"
          ? sums.thisWeek
          : sums.thisMonth;

    return (
      <Card key={field}>
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <p className="text-sm/6 font-medium">
            {field.charAt(0).toUpperCase() + field.slice(1)}
          </p>
          <BarChart className="text-muted-foreground size-4" />
        </div>

        <div>
          <p className="text-2xl font-bold">{relevantSum.toFixed(2)}</p>
          <p className="text-muted-foreground text-xs/5">
            {activeTab === "today"
              ? "today"
              : activeTab === "week"
                ? "this week"
                : "this month"}
          </p>
        </div>
      </Card>
    );
  });
};
