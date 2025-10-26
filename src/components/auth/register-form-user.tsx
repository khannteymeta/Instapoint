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
import { registerUser, sendVerificationCode, verifyCode } from "@/lib/actions";
import { useActionState } from "react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import EmailVerification from "./email-verification";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface RegisterFormProps {
  role: "admin" | "user";
  title: string;
  description: string;
  buttonText: string;
  buttonColor?: string;
  showLogInLink?: boolean;
}

export default function RegisterForm({
  role,
  title,
  description,
  buttonText,
  buttonColor = "bg-blue-600 hover:bg-blue-700",
  showLogInLink = true,
}: RegisterFormProps) {
  const [errorMessage, formAction, isPending] = useActionState(
    registerUser,
    null
  );

  const [showVerification, setShowVerification] = useState(false);
  const [verificationToken, setVerificationToken] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
  const [userName, setUsername] = useState<string>("");
  const [isVerificationLoading, setIsVerificationLoading] = useState(false);
  const [errorVerifyText, setErrorVerifyText] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (errorMessage) {
      try {
        const response = JSON.parse(errorMessage);
        if (response.requiresVerification) {
          setVerificationToken(response.verificationToken);
          setUserEmail(response.email);
          setShowVerification(true);
        }
      } catch {
        // errorMessage is a regular error string, not JSON
        // This will be displayed as usual
      }
    }
  }, [errorMessage]);

  const handleVerifyCode = async (code: string) => {
    setIsVerificationLoading(true);
    try {
      const data = await verifyCode({ code, token: verificationToken });
      console.log("Verification result:", data);

      if (data?.success) {
        setShowVerification(false);
        toast.success("Verification successful! Redirecting to login...");
        setTimeout(() => {
          router.push("/auth/login"); // Change to your dashboard route
        }, 1500);
        if (formRef.current) {
          const codeInput = document.createElement("input");
          codeInput.type = "hidden";
          codeInput.name = "verificationCode";
          codeInput.value = code;
          formRef.current.appendChild(codeInput);

          const tokenInput = document.createElement("input");
          tokenInput.type = "hidden";
          tokenInput.name = "verificationToken";
          tokenInput.value = verificationToken;
          formRef.current.appendChild(tokenInput);
          formRef.current.requestSubmit();
        }
      } else {
        setErrorVerifyText(
          data?.message || "Verification failed. Please try again."
        );
      }
    } catch (error) {
      console.error("Verification failed:", error);
      throw error;
    } finally {
      setIsVerificationLoading(false);
    }
  };

  const handleOnSubmit = async () => {
    console.log("email", userEmail);
    const res = await sendVerificationCode(userEmail, userName);
    console.log("Verification code sent:", res);

    if (res.success) {
      setVerificationToken(res.verified_token || "");
      setShowVerification(true);
    } else {
      alert(
        res.message || "Failed to send verification code. Please try again."
      );
    }
  };

  const handleResendCode = async () => {
    try {
      await sendVerificationCode(userEmail, userName);
    } catch (error) {
      console.error("Failed to resend code:", error);
      throw error;
    }
  };

  // Show only verification-related errors, not the JSON response
  const displayError =
    errorMessage && !errorMessage.includes("requiresVerification")
      ? errorMessage
      : undefined;

  return (
    <>
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <form ref={formRef} action={formAction}>
          <CardContent className="grid gap-4">
            <input type="hidden" name="role" value={role} />
            <div className="grid gap-2">
              <Label htmlFor="merchantName" className="text-blue-500">
                Merchant Name
              </Label>
              <Input
                id="merchantName"
                name="merchantName"
                type="text"
                placeholder="merchant name"
                required
                disabled={isPending}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="user"
                required
                disabled={isPending}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder="username"
                required
                disabled={isPending}
                onChange={(e) => {
                  console.log("Username changed:", e.target.value);
                  setUsername(e.target.value);
                }}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="example@example.com"
                required
                disabled={isPending}
                onChange={(e) => {
                  console.log("Email changed:", e.target.value);
                  setUserEmail(e.target.value);
                }}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                disabled={isPending}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                minLength={6}
                disabled={isPending}
              />
            </div>
            {displayError && (
              <div className="text-sm text-center text-red-600">
                {displayError}
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-4 mt-5">
            <Button type="submit" className={`hidden`} />
            <Button
              type="button"
              className={`w-full ${buttonColor}`}
              disabled={isPending}
              onClick={handleOnSubmit}
            >
              {isPending ? "Creating Account..." : buttonText}
            </Button>

            {showLogInLink && (
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">
                Already have an account?{" "}
                <Link
                  href="/auth/login"
                  className="underline font-medium text-blue-500 hover:text-blue-600"
                >
                  Sign in
                </Link>
              </p>
            )}
          </CardFooter>
        </form>
      </Card>

      <EmailVerification
        isOpen={showVerification}
        onClose={() => setShowVerification(false)}
        email={userEmail}
        onVerify={handleVerifyCode}
        onResend={handleResendCode}
        errorText={errorVerifyText}
        isLoading={isVerificationLoading}
      />
    </>
  );
}
