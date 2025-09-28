import { Dashboard } from "@/components/dashboard";
import { DashboardContent } from "./dashboard-content";

const DashboardPage = () => {
  return (
    <>
      <Dashboard title="dashboard">
        <DashboardContent />
      </Dashboard>
    </>
  );
};
export default DashboardPage;
