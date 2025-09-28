import { createTRPCRouter } from "@/trpc/init";
import { authRouter } from "./auth-router";
import { categoryRouter } from "./category-router";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  category: categoryRouter,
});

export type AppRouter = typeof appRouter;
