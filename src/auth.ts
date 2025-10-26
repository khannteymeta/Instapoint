import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { UserAPI } from "@/data/userAuth";
import NextAuth, { CredentialsSignin } from "next-auth";

import type { NextAuthConfig } from "next-auth";

class CustomError extends CredentialsSignin {
  code = "invalid_credentials";
}

export const authConfig = {
  callbacks: {
    authorized({ auth, request: {} }) {
      return !!auth?.user?.session_token;
    },
    jwt({ token, user }) {
      console.log("JWT callback:", { token, user });
      if (user) {
        token.role = user.role;
        token.session_token = user.session_token;
      }
      return token;
    },
    session({ session, token }) {
      console.log("Session callback:", { session, token });
      return {
        ...session,
        user: {
          ...session.user,
          role: token.role?.toString() || session.user.role,
          session_token:
            token.session_token?.toString() || session.user.session_token,
        },
      };
    },
  },
  providers: [
    Credentials({
      async authorize(credentials) {
        // console.log('Authorizing user with credentials:', credentials);

        const parsedCredentials = z
          .object({
            username: z.string(),
            password: z.string().min(3),
            bo: z.string().optional(),
          })
          .safeParse(credentials);

        // console.log('Parsed credentials:', parsedCredentials);

        if (parsedCredentials.success) {
          try {
            const { username, password } = parsedCredentials.data;
            const user = await UserAPI.getUser({
              login: {
                username,
                password,
                mode: parsedCredentials.data.bo === "true" ? "bo" : undefined,
              },
            });

            // Check if user exists
            if (!user) {
              console.error("User not found");
              return null;
            }

            return {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role,
              session_token: user.session_token,
              image: user.image,
            };
          } catch (error) {
            console.error("Error authorizing user:", error);
            throw new CustomError("Failed to authorize user", { cause: error });
          }
        }

        console.error("Invalid credentials format:", parsedCredentials.error);
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/auth/login",
  },
} satisfies NextAuthConfig;

export const { auth, signIn, signOut, handlers } = NextAuth(authConfig);
