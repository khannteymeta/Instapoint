import React from "react";
import View from "./view";
import { redirect } from "next/dist/client/components/navigation";
import { auth } from "@/auth";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.session_token) {
    redirect("/auth/login");
  }

  return (
    <>
      <View session={session} />
    </>
  );
}
