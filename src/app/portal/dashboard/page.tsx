import { auth } from "@/auth";
import BODashboard from "./view";
import BusinessDashboard from "./business-dashboard";

export default async function Page() {
  const session = await auth();

  return (
    <>
      {session?.user.role === "superadmin" ? (
        <BODashboard />
      ) : (
        <BusinessDashboard />
        
      
      )}
    </>
  );
}
