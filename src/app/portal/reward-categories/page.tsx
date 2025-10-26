import React from "react";
import View from "./view";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
// import View from './view';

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
