"use client";

import { AuthAPI, SessionResponse } from "@/data/auth";
import { QueryKeys } from "@/data/query_keys";
import { VFSClient } from "@/lib/vfs";
import { useQuery } from "@tanstack/react-query";
import { Session } from "next-auth";
import { createContext, useContext, useEffect, useState } from "react";
import React from "react";

interface ModuleContext {
  vfs?: VFSClient;
}

interface AuthContextProps {
  title?: string;
  setTitle?: (title: string) => void;

  moduleCtx?: ModuleContext;

  // current user auth session
  auth?: SessionResponse | null;
  isBo: boolean;
  needToLogin?: boolean;
}

const AppContext = createContext<AuthContextProps | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within a AppContextProvider");
  }
  return context;
};

export const AppContextProvider: React.FC<{
  children: React.ReactNode;
  session?: Session | null;
}> = ({ children, session }) => {
  const [title, setTitle] = useState<string>("");
  const [needToLogin, setNeedToLogin] = useState<boolean>(false);

  const isBO = session?.user?.role.toLowerCase() === "superadmin";
  const { data, error } = useQuery({
    queryKey: [QueryKeys.me, isBO],
    queryFn: () => AuthAPI.me({ bo: isBO }),
    retry: 0, // Do not retry failed requests
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: (query) => {
      if (query.state.data) {
        return true;
      }
      return false;
    },
    enabled: !!session,
  });

  useEffect(() => {
    if (error && error.message === 'Invalid session token') {
      // Handle invalid session token error
      // Redirect user to login page or show a modal
      console.log('Session token is invalid. Please log in again.');
      setNeedToLogin(true);
    } else {
      setNeedToLogin(false);
    }
  }, [error]);

  return (
    <AppContext.Provider
      value={{
        title,
        setTitle,
        moduleCtx: {
          vfs: data?.upload?.url
            ? new VFSClient({
                url: data?.upload?.url || "",
                api_hash: data?.upload?.hash,
                bucket_id: data?.upload?.bucket_id,
              })
            : undefined,
        },
        auth: data || null,
        isBo: isBO,
        needToLogin,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
