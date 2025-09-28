import { currentUser } from "@clerk/nextjs/server";
import { baseProcedure, createTRPCRouter } from "../init";
import { db } from "@/db";

export const authRouter = createTRPCRouter({
  getDatabaseSyncStatus: baseProcedure.query(async ({ ctx }) => {
    const auth = await currentUser();
    if (!auth) return { isSynced: false };

    const user = await db.user.findFirst({
      where: { externalId: auth.id },
    });

    if (!user) {
      await db.user.create({
        data: {
          quotaLimit: 100,
          email: auth.emailAddresses[0]?.emailAddress,
          externalId: auth.id,
        },
      });

      return { isSynced: true };
    }

    return { isSynced: true };
  }),
});
