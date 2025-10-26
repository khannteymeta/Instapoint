import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    role?: string;
    session_token?: string | null;
  }

  interface Session extends DefaultSession {
    user: {
      role: string;
      session_token?: string | null;
    } & DefaultSession['user'];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    session_token?: string | null;
  }
}
