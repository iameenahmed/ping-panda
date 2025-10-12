import { Dashboard } from "@/components/dashboard";
import { DashboardContent } from "./dashboard-content";
import { CreateEventCategoryModal } from "@/components/create-event-category-modal";
import { PaymentSuccessModal } from "@/components/payment-success-modal";
import { createCheckoutSession } from "@/lib/stripe";
import { currentUser } from "@clerk/nextjs/server";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import { PlusIcon } from "lucide-react";
import { db } from "@/db";

interface PageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

const DashboardPage = async ({ searchParams }: PageProps) => {
  const auth = await currentUser();

  if (!auth) redirect("/sign-in");

  const user = await db.user.findUnique({
    where: { externalId: auth.id },
  });

  if (!user) redirect("/sign-in");

  const intent = searchParams.intent;

  if (intent === "upgrade") {
    const session = await createCheckoutSession({
      userEmail: user.email,
      userId: user.id,
    });

    if (session.url) redirect(session.url);
  }

  const success = searchParams.success;

  return (
    <>
      {success ? <PaymentSuccessModal /> : null}

      <Dashboard
        cta={
          <CreateEventCategoryModal>
            <Button>
              <PlusIcon className="size-4" />
              Add Category
            </Button>
          </CreateEventCategoryModal>
        }
        title="Dashboard"
      >
        <DashboardContent />
      </Dashboard>
    </>
  );
};
export default DashboardPage;
