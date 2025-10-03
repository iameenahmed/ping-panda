import { db } from "@/db";
import { z } from "zod";
import { startOfMonth } from "date-fns";
import { createTRPCRouter, protectedProcedure } from "../init";
import {
  CATEGORY_NAME_VALIDATOR,
  EVENT_CATEGORY_VALIDATOR,
} from "@/lib/validators/category-validator";
import { TRPCError } from "@trpc/server";

export const categoryRouter = createTRPCRouter({
  getEventCategories: protectedProcedure.query(async ({ ctx }) => {
    const categories = await db.eventCategory.findMany({
      where: { userId: ctx.user.id },
      select: {
        id: true,
        name: true,
        emoji: true,
        color: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { updatedAt: "desc" },
    });

    const categoriesWithCounts = await Promise.all(
      categories.map(async (category) => {
        const now = new Date();
        const firstDayOfMonth = startOfMonth(now);

        const [uniqueFieldCount, eventCounts, lastPing] = await Promise.all([
          db.event
            .findMany({
              where: {
                eventCategory: { id: category.id },
                createdAt: { gte: firstDayOfMonth },
              },
              select: { fields: true },
              distinct: ["fields"],
            })
            .then((events) => {
              const fieldNames = new Set<string>();
              events.forEach((event) => {
                Object.keys(event.fields as object).forEach((fieldName) => {
                  fieldNames.add(fieldName);
                });
              });

              return fieldNames.size;
            }),

          db.event.count({
            where: {
              eventCategory: { id: category.id },
              createdAt: { gte: firstDayOfMonth },
            },
          }),

          db.event.findFirst({
            where: { eventCategory: { id: category.id } },
            orderBy: { createdAt: "desc" },
            select: { createdAt: true },
          }),
        ]);

        return {
          ...category,
          uniqueFieldCount,
          eventCounts,
          lastPing: lastPing?.createdAt || null,
        };
      }),
    );

    return { categories: categoriesWithCounts };
  }),

  deleteCategory: protectedProcedure
    .input(z.object({ name: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const { name } = input;
      await db.eventCategory.delete({
        where: { name_userId: { name, userId: ctx.user.id } },
      });
    }),

  createCategory: protectedProcedure
    .input(EVENT_CATEGORY_VALIDATOR)
    .mutation(async ({ ctx, input }) => {
      const { name, color, emoji } = input;

      // TODO: ADD PAID PLAN LOGIC

      await db.eventCategory.create({
        data: {
          name: name.toLowerCase(),
          color: parseInt(color.replace("#", ""), 16),
          emoji,
          userId: ctx.user.id,
        },
      });
    }),

  insertQuickStartCategories: protectedProcedure.mutation(async ({ ctx }) => {
    await db.eventCategory.createMany({
      data: [
        { name: "bug", color: 0xff6b6b, emoji: "🐛" },
        { name: "sale", color: 0xffeb3b, emoji: "💰" },
        { name: "question", color: 0x6c5ce7, emoji: "🤔" },
      ].map((category) => ({
        ...category,
        userId: ctx.user.id,
      })),
    });
  }),

  pollCategory: protectedProcedure
    .input(z.object({ name: CATEGORY_NAME_VALIDATOR }))
    .query(async ({ ctx, input }) => {
      const { name } = input;

      const category = await db.eventCategory.findUnique({
        where: { name_userId: { name, userId: ctx.user.id } },
        include: {
          _count: {
            select: {
              Events: true,
            },
          },
        },
      });

      if (!category) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `Category ${name} not found`,
        });
      }

      return category._count.Events > 0;
    }),
});
