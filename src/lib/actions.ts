"use server";

import { signIn, signOut } from "@/auth";
import { UserAPI, VerificationType } from "@/data/userAuth";

export async function logoutAction() {
  await signOut();
}

export interface LoginFormFields {
  username: string;
  password: string;
  role: "bo" | "";
}

interface AuthenticateResponse {
  error?: string;
  data?: string | number;
  username?: string;
}

export async function authenticate(
  input: LoginFormFields
): Promise<AuthenticateResponse> {
  const { username, password, role } = input;
  try {
    await signIn("credentials", {
      username,
      password,
      bo: role === "bo",
      redirectTo: "/portal/dashboard",
    });

    return {};
  } catch (_) {
    // if (error.message === "NEXT_REDIRECT") {
    //   return {};
    // }

    return {
      error: "Invalid username or password",
    };
  }
}

export async function registerUser(
  // prevState: string | null | undefined,
  formData: FormData
): Promise<string | null> {
  try {
    const fullName = formData.get("fullName") as string;
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const merchant_name = formData.get("merchant_name") as string;
    const password = formData.get("password") as string;
    const verificationToken = formData.get("verificationToken") as string;

    const user = await UserAPI.createUser({
      register: {
        name: fullName,
        username: username,
        merchant_name,
        email: email,
        password: password,
        verified_token: verificationToken || "",
      },
    });

    if (!user) {
      return "Registration failed. Please try again.";
    }

    // redirect("/login");
    return null;
  } catch (error) {
    console.error("Registration error:", error);
  }

  return null;
}

export async function sendVerificationCode(email: string, username: string) {
  return await UserAPI.sendVerificationCode(
    VerificationType.EMAIL,
    email,
    username
  );
}

export async function verifyCode(data: { code: string; token: string }) {
  // Use the API to verify the code
  const result = await UserAPI.verifyCode(data);
  return result;
}
