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
import { authenticate, LoginFormFields } from "@/lib/actions";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

interface LoginFormProps {
  role: "bo" | "";
  title: string;
  description: string;
  buttonText: string;
  buttonColor?: string;
  showSignUpLink?: boolean;
  showForgotPassword?: boolean;
}

const formSchema = z.object({
  username: z.string().min(2).max(100),
  password: z.string().min(6).max(100),
});

export default function LoginForm({
  role,
  title,
  description,
  buttonText,
  buttonColor = "bg-blue-600 hover:bg-blue-700",
  showSignUpLink = false,
}: LoginFormProps) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onLoginSubmit = async (data: LoginFormFields) => {
    setIsPending(true);
    try {
      const res = await authenticate(data);
      if (res.error) {
        toast.error(res.error);
      } else {
        toast.success("Login successful! Redirecting to dashboard...");
        setTimeout(() => {
          router.push("/portal/dashboard");
        }, 1500);
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Card
      className={`w-full max-w-sm ${role === "bo" ? "border-yellow-400" : ""}`}
    >
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((data) =>
            onLoginSubmit({
              ...data,
              role,
            })
          )}
        >
          <CardContent className="grid gap-4">
            <input type="hidden" name="role" value={role} />
            <div className="grid gap-2">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email/Username</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={
                          role === "bo"
                            ? "admin@gmail.com"
                            : "email or username"
                        }
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      This is your email or username that you used to login.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-2">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormDescription>
                      Please enter your password.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 mt-5">
            <Button
              type="submit"
              className={`w-full ${buttonColor}`}
              disabled={isPending}
            >
              {isPending ? "Signing in..." : buttonText}
            </Button>

            <Link
              href="/auth/forgot-password"
              className="font-medium text-center hover:underline text-gray-600 dark:text-gray-400"
            >
              Forgot Password?
            </Link>

            {showSignUpLink && (
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">
                Don`t have an account?{" "}
                <Link
                  href="/auth/signup"
                  className="underline font-medium text-blue-500 hover:text-blue-600"
                >
                  Sign up
                </Link>
              </p>
            )}

            {role === "bo" ? (
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">
                <Link
                  href="/auth/login"
                  className="underline font-medium hover:text-blue-600"
                >
                  Login as Business
                </Link>
              </p>
            ) : (
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">
                <Link
                  href="/auth/login?mode=bo"
                  className="underline font-medium text-blue-500 hover:text-blue-600"
                >
                  Login as Back-Office
                </Link>
              </p>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
