import { auth } from "@/auth";
import BusinessReportDashboard from "./business-report-dashboard";
import SuperadminDashboard from "./superadmin-dashboard";

export default async function Page() {
  const session = await auth();

  return (
    <>
      {session?.user.role === "superadmin" ? (
        <SuperadminDashboard />
      ) : (
        <BusinessReportDashboard />
      )}
    </>
  );
}
