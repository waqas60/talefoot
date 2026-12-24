"use client";

import React, { createContext, useContext, useMemo } from "react";
import { ConvexReactClient, useQuery } from "convex/react";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { talefootApi } from "@/lib/convex-api";
import { Navbar } from "./Navbar";

interface TalefootRuntimeContextValue {
  convexReady: boolean;
}

const TalefootRuntimeContext = createContext<TalefootRuntimeContextValue>({
  convexReady: false,
});

export function useTalefootRuntime() {
  return useContext(TalefootRuntimeContext);
}

function ConnectedNavbar() {
  const user = useQuery(talefootApi.users.getCurrentUser) as
    | { displayName?: string; username?: string }
    | null
    | undefined;
  return (
    <Navbar
      isAuthenticated={Boolean(user)}
      userLabel={user?.displayName || user?.username || null}
    />
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL?.trim();

  const client = useMemo(() => {
    if (!convexUrl || convexUrl.includes("your-deployment")) return null;
    try {
      return new ConvexReactClient(convexUrl);
    } catch {
      return null;
    }
  }, [convexUrl]);

  if (!client) {
    return (
      <TalefootRuntimeContext.Provider value={{ convexReady: false }}>
        <Navbar isAuthenticated={false} />
        {children}
      </TalefootRuntimeContext.Provider>
    );
  }

  return (
    <TalefootRuntimeContext.Provider value={{ convexReady: true }}>
      <ConvexAuthProvider
        client={client}
        api={{
          refreshSession: talefootApi.auth.refreshSession,
          signOut: talefootApi.auth.signOut,
          isAuthenticated: talefootApi.auth.isAuthenticated,
        }}
      >
        <ConnectedNavbar />
        {children}
      </ConvexAuthProvider>
    </TalefootRuntimeContext.Provider>
  );
}
