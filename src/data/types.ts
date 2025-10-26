import { Session } from "next-auth";
import { VerificationType } from "./userAuth";

export interface AuthProps {
  session_token?: string;
  session?: Session;
  is_bo?: boolean; // indicates if the user is a back-office user

  login?: {
    username: string;
    password: string;
    mode?: "bo" | undefined;
  };

  register?: {
    name: string;
    username: string;
    email: string;
    password: string;
    merchant_name: string;
    verified_token?: string;
  };

  sendVerificationCode?: {
    verificationType: VerificationType;
    email: string;
  };

  verifyCode?: {
    verificationToken: string;
    code: string;
  };

  resendVerificationCode?: {
    token: string;
  };

  merchant_id?: string;
  option_mode?: boolean;

  includes?: string; // comma-separated list of related entities to include
}
