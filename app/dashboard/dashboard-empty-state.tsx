"use client";

import { CreateEventCategoryModal } from "@/components/create-event-category-modal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const DashboardEmptyState = () => {
  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const { mutate: insertQuickStartCategories, isPending } = useMutation(
    trpc.category.insertQuickStartCategories.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: trpc.category.getEventCategories.queryKey(),
        });
      },
    }),
  );
  return (
    <Card className="flex flex-1 flex-col items-center justify-center rounded-2xl p-6 text-center">
      <div className="flex w-full justify-center">
        <img
          src="/brand-asset-wave.png"
          alt="No categories"
          className="-mt-24 size-48"
        />
      </div>

      <h1 className="mt-2 text-xl/8 font-medium tracking-tight text-gray-900">
        No Event Categories Yet
      </h1>

      <p className="mt-2 mb-8 max-w-prose text-sm/6 text-gray-600">
        Start tracking events by creating your first category.
      </p>

      <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
        <Button
          variant="outline"
          className="flex w-full items-center sm:w-auto"
          onClick={() => insertQuickStartCategories()}
          disabled={isPending}
        >
          <span className="size-5">🚀</span>
          <span>{isPending ? "Creating..." : "Quickstart"}</span>
        </Button>

        <CreateEventCategoryModal containerClassName="w-full sm:w-auto">
          <Button className="flex w-full items-center space-x-2 sm:w-auto">
            <span>Add Category</span>
          </Button>
        </CreateEventCategoryModal>
      </div>
    </Card>
  );
};
