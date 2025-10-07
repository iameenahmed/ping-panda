"use client";

import type { EventCategory } from "@/lib/generated/prisma/client";
import { EmptyCategoryState } from "./empty-category-state";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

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

  if (!pollingData) {
    return <EmptyCategoryState categoryName={category.name} />;
  }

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
        enabled: pollingData,
      },
    ),
  );

  return <></>;
};
