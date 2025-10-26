import { auth } from "@/auth";
import SignUpForm from "@/components/auth/register-form-user";
import { redirect } from "next/navigation";

export default async function UserSignUpPage() {
  const session = await auth();

  if (session?.user?.session_token) {
    // If the user is already logged in, redirect to the user dashboard
    redirect("/portal/dashboard");
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4">
      <SignUpForm
        role="user"
        title="Create Account"
        description="Enter your information to create merchant account"
        buttonText="Create Account"
        buttonColor="bg-blue-600 hover:bg-blue-700"
        showLogInLink={true}
      />
    </div>
  );
}
