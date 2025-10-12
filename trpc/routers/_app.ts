import { createTRPCRouter } from "@/trpc/init";
import { authRouter } from "./auth-router";
import { categoryRouter } from "./category-router";
import { paymentRouter } from "./payment-router";
import { projectRouter } from "./project-router";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  category: categoryRouter,
  payment: paymentRouter,
  project: projectRouter,
});

export type AppRouter = typeof appRouter;
