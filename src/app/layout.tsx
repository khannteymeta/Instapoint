import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthSessionProvider from "@/components/providers/session-provider";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster as Sooner } from "@/components/ui/sonner";
import { auth } from "@/auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Instapoint - Reward More. Retain Longer.",
  description: "Loyalty, Built for Developers. Loved by Customers.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthSessionProvider session={session}>
          <Suspense
            fallback={
              <div className="flex flex-col gap-4 p-8">
                <Skeleton className="h-8 w-1/3 mb-4" />
                <Skeleton className="h-6 w-2/3 mb-2" />
                <Skeleton className="h-96 w-full" />
                <Skeleton className="h-20 w-100 rounded-full" />
              </div>
            }
          >
            {children}
            <Sooner
              toastOptions={{
                className:
                  "bg-white border border-gray-200 dark:bg-background dark:border-input",
                classNames: {
                  title: "font-sans text-black dark:text-white",
                  description: "font-sans text-black dark:text-white",
                  actionButton: "font-sans text-black dark:text-white",
                  closeButton: "font-sans dark:text-white",
                  content: "font-sans text-black dark:text-white",
                  success: "!text-green-500",
                  error: "!text-red-500",
                  info: "!text-blue-500",
                  warning: "!text-yellow-500",
                },
              }}
              closeButton
            />
          </Suspense>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
