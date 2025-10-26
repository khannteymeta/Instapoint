import React from "react";
import View from "./view";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await auth();
  if (session?.user?.role !== "superadmin") {
    redirect("/portal/dashboard");
    // return (
    //   <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4">
    //     <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
    //     <p className="mt-2 text-gray-600">
    //       You do not have permission to view this page.
    //     </p>
    //   </div>
    // );
  }

  return (
    <>
      <View />
    </>
  );
}
