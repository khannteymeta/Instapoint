"use client";

import { AppContextProvider } from "@/contexts/AppContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  session?: Session | null;
}

export default function AuthSessionProvider({ children, session }: Props) {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider session={session}>
        <AppContextProvider session={session}>{children}</AppContextProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
}
