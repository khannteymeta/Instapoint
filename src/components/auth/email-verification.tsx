"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useState, useEffect } from "react";

interface EmailVerificationProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  onVerify: (code: string) => Promise<void>;
  onResend: () => Promise<void>;
  isLoading?: boolean;
  errorText?: string;
}

export default function EmailVerification({
  isOpen,
  onClose,
  email,
  onVerify,
  onResend,
  errorText,
  isLoading = false,
}: EmailVerificationProps) {
  const [code, setCode] = useState("");
  const [resendTimeout, setResendTimeout] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (isOpen && resendTimeout === 0) {
      setResendTimeout(60);
    }
  }, [isOpen, resendTimeout]);

  useEffect(() => {
    if (resendTimeout > 0) {
      const timer = setInterval(() => {
        setResendTimeout((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [resendTimeout]);

  const handleVerify = async () => {
    if (code.length !== 4) return;

    setIsVerifying(true);
    try {
      await onVerify(code);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    setResendTimeout(60);
    await onResend();
  };

  const handleCodeChange = (value: string) => {
    setCode(value);
    if (value.length === 4) {
      setTimeout(() => handleVerify(), 100);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Verify Your Email</DialogTitle>
          <DialogDescription>
            We`ve sent a 4-digit verification code to{" "}
            <span className="font-medium text-foreground">{email}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex justify-center">
            <InputOTP
              maxLength={4}
              value={code}
              onChange={handleCodeChange}
              disabled={isVerifying || isLoading}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                {/* <InputOTPSlot index={4} />
                <InputOTPSlot index={5} /> */}
              </InputOTPGroup>
            </InputOTP>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            Enter the 4-digit code sent to your email address
          </div>

          <div className="flex flex-col gap-3">
            <Button
              onClick={handleVerify}
              disabled={code.length !== 4 || isVerifying || isLoading}
              className="w-full"
            >
              {isVerifying ? "Verifying..." : "Verify Email"}
            </Button>

            <Button
              variant="outline"
              onClick={handleResend}
              disabled={resendTimeout > 0 || isLoading}
              className="w-full"
            >
              {resendTimeout > 0
                ? `Resend code in ${resendTimeout}s`
                : "Resend verification code"}
            </Button>
            {errorText && (
              <div className="text-sm text-red-600 text-center">
                {errorText}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
