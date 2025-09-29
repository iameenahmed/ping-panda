import { Dashboard } from "@/components/dashboard";
import { DashboardContent } from "./dashboard-content";
import { CreateEventCategoryModal } from "@/components/create-event-category-modal";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

const DashboardPage = () => {
  return (
    <>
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
