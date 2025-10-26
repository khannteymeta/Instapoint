import { auth } from "@/auth";
import LoginForm from "@/components/auth/login-form-user";
import { redirect } from "next/navigation";

export default async function UserLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await searchParams;
  const session = await auth();

  if (session?.user?.session_token) {
    // If the user is already logged in, redirect to the user dashboard
    redirect("/portal/dashboard");
  }

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4">
        <LoginForm
          role={params?.mode === "bo" ? "bo" : ""}
          title={
            params?.mode === "bo" ? "Login to Back-Office" : "Business Login"
          }
          description="Enter your email below to login to your account"
          buttonText="Sign in"
          buttonColor="bg-blue-600 hover:bg-blue-700"
          showSignUpLink={true}
          showForgotPassword={true}
        />
      </div>
    </>
  );
}
