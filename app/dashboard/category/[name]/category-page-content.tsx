"use client";

import type { EventCategory } from "@/lib/generated/prisma/client";
import { EmptyCategoryState } from "./empty-category-state";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { BarChart } from "lucide-react";
import { getColumns } from "./columns";
import { NumericFieldSumCards } from "./numeric-field-sum-cards";
import { DataTable } from "./data-table";
import Heading from "@/components/heading";

interface CategoryPageContentProps {
  hasEvents: boolean;
  category: EventCategory;
}

export const CategoryPageContent = ({
  hasEvents: initialHasEvents,
  category,
}: CategoryPageContentProps) => {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "10");

  const [activeTab, setActiveTab] = useState<"today" | "week" | "month">(
    "today",
  );
  const [pagination, setPagination] = useState({
    pageIndex: page - 1,
    pageSize: limit,
  });

  const trpc = useTRPC();
  const { data: pollingData } = useQuery(
    trpc.category.pollCategory.queryOptions(
      { name: category.name },
      { initialData: initialHasEvents },
    ),
  );

  const { data, isFetching } = useQuery(
    trpc.category.getEventsByCategoryName.queryOptions(
      {
        name: category.name,
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
        timeRange: activeTab,
      },
      {
        refetchOnWindowFocus: false,
        enabled: !!pollingData,
      },
    ),
  );

  const router = useRouter();

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.set("page", (pagination.pageIndex + 1).toString());
    searchParams.set("limit", pagination.pageSize.toString());
    router.push(`?${searchParams.toString()}`, { scroll: false });
  }, [pagination, router]);

  if (!pollingData) {
    return <EmptyCategoryState categoryName={category.name} />;
  }

  const columns = getColumns(category, data);

  return (
    <div>
      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          setActiveTab(value as "today" | "week" | "month");
        }}
      >
        <TabsList className="mb-2">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">This Week</TabsTrigger>
          <TabsTrigger value="month">This Month</TabsTrigger>
        </TabsList>
        <TabsContent value={activeTab}>
          <div className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-brand-700 border-2">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <p className="text-sm/6 font-medium">Total Events</p>
                <BarChart className="text-muted-foreground size-4" />
              </div>

              <div>
                <p className="text-2xl font-bold">{data?.eventsCount || 0}</p>
                <p className="text-muted-foreground text-xs/5">
                  Events{" "}
                  {activeTab === "today"
                    ? "today"
                    : activeTab === "week"
                      ? "this week"
                      : "this month"}
                </p>
              </div>
            </Card>
            <NumericFieldSumCards data={data} activeTab={activeTab} />
          </div>

          <Heading className="mb-4">Events Overview</Heading>
          <DataTable
            columns={columns}
            data={data?.events || []}
            pageCount={Math.ceil(
              (data?.eventsCount || 0) / pagination.pageSize,
            )}
            onPaginationChange={setPagination}
            pagination={pagination}
            isFetching={isFetching}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
