import { appConfig } from "@/app.config";
import { AuthProps } from "./types";
import { authorizedFetch } from "./fetcher";

const url = appConfig.baseAPIUrl + "/api/v1/bs/auth";
const bo_url = appConfig.baseAPIUrl + "/api/v1/bo/auth";

export enum VerificationType {
  EMAIL = "EMAIL",
  SMS = "SMS",
}

export interface AuthResponse {
  user: {
    id: string;
    name: string | null;
    username: string;
    email: string;
    phone_number: string | null;
    merchant_id: string | null;
    role: string;
  };
  session_token: string;
  expires_at: Date | null;
  last_used_at: Date | null;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
  image?: string | null;
}

export interface SendVerificationResponse {
  success: boolean;
  message: string;
  resend_token?: string;
  reset_token?: string;
  verified_token?: string;
  verified_at?: string; // ISO date string
}

export interface VerifyCodeResponse {
  success: boolean;
  message: string;
  verified_token?: Date;
  verified_at?: string;
}

export interface ResendCode {
  success: boolean;
  message: string;
  token?: string;
}

export interface Transaction {
  id: number;
  type: "earned" | "redeemed";
  points: number;
  description: string;
  date: string;
}

export interface Reward {
  id: number;
  name: string;
  points: number;
  description: string;
}

export const UserAPI = {
  async getUser(auth: AuthProps): Promise<
    | (User & {
        session_token?: string | null;
      })
    | null
  > {
    const _url = auth.login?.mode === "bo" ? bo_url : url;
    if (auth.login) {
      const res = await fetch(`${_url}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(auth.login),
      });

      if (!res.ok) {
        const errRes = await res.json();
        console.error("Failed to fetch user data:", errRes);
        throw new Error(errRes.message || "Failed to fetch user data");
      }

      const data: AuthResponse = await res.json();
      return {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name || data.user.email.split("@")[0],
        role: data.user.role,
        session_token: data.session_token || null,
      };
    }

    return {
      id: auth.session?.user?.id || "-",
      email: auth.session?.user?.email || "",
      name: auth.session?.user?.name || "",
      role: auth.session?.user?.role || "user",
    };
  },

  async sendVerificationCode(
    verificationType: VerificationType,
    email: string,
    username: string
  ): Promise<SendVerificationResponse> {
    try {
      const res = await fetch(`${url}/send-verification`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: verificationType,
          target: email,
          username: username,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Send verification code error:", errorData);
        throw new Error(errorData.message);
      }

      const data: SendVerificationResponse = await res.json();
      return data;
    } catch (_) {
      return {
        success: false,
        message: "Failed to send verification code",
      };
    }
  },

  async verifyCode(input: {
    code: string;
    token: string;
  }): Promise<VerifyCodeResponse | null> {
    try {
      const res = await fetch(`${url}/verify-code`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to verify code");
      }

      const data: VerifyCodeResponse = await res.json();
      return data;
    } catch (_) {
      return {
        success: false,
        message: "Failed to verify code",
      };
    }
  },

  async resendVerificationCode(
    verificationToken: string
  ): Promise<ResendCode | null> {
    try {
      const res = await fetch(`${url}/resend-verification`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          verification_token: verificationToken,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(
          errorData.message || "Failed to resend verification code"
        );
      }

      const data = await res.json();
      return {
        success: true,
        message: data.message || "Verification code resent successfully",
        token: data.token,
      };
    } catch (_) {
      return {
        success: false,
        message: "Failed to resend verification code",
      };
    }
  },

  async createUser(auth: AuthProps): Promise<User | null> {
    if (auth.register) {
      const res = await fetch(`${url}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(auth.register),
      });

      console.log("Creating user with data:", auth.register);

      if (!res.ok) {
        console.error("Failed to create user:", res.statusText);
        return null;
      }

      const data: AuthResponse = await res.json();
      return {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name || data.user.email.split("@")[0],
        role: data.user.role,
      };
    }
    return {
      id: auth.session?.user?.id || "-",
      email: auth.session?.user?.email || "",
      name: auth.session?.user?.name || "",
      role: auth.session?.user?.role || "user",
      image: auth.session?.user?.image || null,
    };
  },

  // logout
  async logout(auth?: AuthProps): Promise<void> {
    const res = await authorizedFetch(`${url}/logout`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      token: auth?.session_token,
    });

    if (!res.ok) {
      console.error("Failed to logout:", res.statusText);
      throw new Error("Logout failed");
    }
  },
};
