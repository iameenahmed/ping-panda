"use client";

import type { EventCategory } from "@/lib/generated/prisma/client";
import { EmptyCategoryState } from "./empty-category-state";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";

interface CategoryPageContentProps {
  hasEvents: boolean;
  category: EventCategory;
}

export const CategoryPageContent = ({
  hasEvents: initialHasEvents,
  category,
}: CategoryPageContentProps) => {
  const trpc = useTRPC();
  const { data: pollingData } = useQuery({
    queryKey: trpc.category.pollCategory.queryKey({ name: category.name }),
    queryFn: () =>
      trpc.category.pollCategory.queryOptions(
        { name: category.name },
        { initialData: initialHasEvents },
      ),
  });

  if (!pollingData) {
    return <EmptyCategoryState categoryName={category.name} />;
  }

  return <></>;
};
