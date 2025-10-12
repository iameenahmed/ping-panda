import { createTRPCRouter, protectedProcedure } from "../init";
import { FREE_QUOTA, PAID_QUOTA } from "@/constants";
import { addMonths, startOfMonth } from "date-fns";
import { db } from "@/db";
import z from "zod";

export const projectRouter = createTRPCRouter({
  getUsage: protectedProcedure.query(async ({ ctx }) => {
    const { user } = ctx;

    const currentDate = startOfMonth(new Date());

    const quota = await db.quota.findFirst({
      where: {
        userId: user.id,
        month: currentDate.getMonth() + 1, // months are zero based
        year: currentDate.getFullYear(),
      },
    });

    const eventsCount = quota?.count || 0;

    const categoryCount = await db.eventCategory.count({
      where: { userId: user.id },
    });

    const limits = user.plan === "PRO" ? PAID_QUOTA : FREE_QUOTA;
    const resetDate = addMonths(currentDate, 1); // start of the next month

    return {
      categoriesUsed: categoryCount,
      categoriesLimit: limits.maxCategoriesPerMonth,
      eventsUsed: eventsCount,
      eventsLimit: limits.maxEventsPerMonth,
      resetDate,
    };
  }),

  updateDiscordId: protectedProcedure
    .input(z.object({ discordId: z.string().max(20) }))
    .mutation(async ({ ctx, input }) => {
      const { user } = ctx;
      const { discordId } = input;

      await db.user.update({
        where: { id: user.id },
        data: { discordId },
      });

      return { success: true };
    }),
});
