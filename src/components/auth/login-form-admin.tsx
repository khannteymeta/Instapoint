"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authenticate } from "@/lib/actions";
import { useActionState } from "react";

export default function LoginFormAdmin() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <Card className="w-full max-w-sm border-yellow-400">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl">Admin Portal</CardTitle>
        <CardDescription>
          Enter your administrator credentials to continue
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="admin@instapoint.com"
              required
              disabled={isPending}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              disabled={isPending}
            />
          </div>
          <input type="hidden" name="role" value="admin" />
          {errorMessage && (
            <div className="text-sm text-center text-red-600">
              {errorMessage}
            </div>
          )}
        </CardContent>
        <CardFooter className="mt-5 flex flex-col gap-4">
          <Button
            type="submit"
            className="w-full bg-yellow-500 text-gray-900 hover:bg-yellow-600"
            disabled={isPending}
          >
            {isPending ? "Signing in..." : "Sign in as Admin"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
