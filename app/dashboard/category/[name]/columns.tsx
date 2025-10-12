"use client";

import type { Event, EventCategory } from "@/lib/generated/prisma/client";
import type { ColumnDef, Row } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const getColumns = (
  category: EventCategory,
  data:
    | {
        events: Event[];
        eventsCount: number;
      }
    | undefined,
): ColumnDef<Event>[] => {
  return [
    {
      accessorKey: "category",
      header: "Category",
      cell: () => <span>{category.name || "Uncategorized"}</span>,
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => {
              column.toggleSorting(column.getIsSorted() === "asc");
            }}
          >
            Date
            <ArrowUpDown className="ml-2 size-4" />
          </Button>
        );
      },
      cell: ({ row }) => new Date(row.getValue("createdAt")).toLocaleString(),
    },
    ...(data?.events[0]
      ? Object.keys(data.events[0].fields as object).map((field) => ({
          accessorFn: (row: Event) =>
            (row.fields as Record<string, any>)[field],
          header: field,
          cell: ({ row }: { row: Row<Event> }) => {
            const value = (row.original.fields as Record<string, any>)[field];
            if (typeof value === "string") {
              return value.charAt(0).toUpperCase() + value.slice(1);
            }
            return value || "-";
          },
        }))
      : []),
    {
      accessorKey: "deliveryStatus",
      header: "Delivery Status",
      cell: ({ row }) => (
        <span
          className={cn("rounded-full px-2 py-1 text-xs font-semibold", {
            "bg-green-100 text-green-800":
              row.getValue("deliveryStatus") === "DELIVERED",
            "bg-yellow-100 text-yellow-800":
              row.getValue("deliveryStatus") === "PENDING",
            "bg-red-100 text-red-800":
              row.getValue("deliveryStatus") === "FAILED",
          })}
        >
          {row.getValue("deliveryStatus")}
        </span>
      ),
    },
  ];
};
