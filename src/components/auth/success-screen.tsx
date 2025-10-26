import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function SuccessScreen() {
  return (
    <Card className="w-full max-w-md mx-auto bg-white shadow-lg">
      <CardHeader className="text-center pb-4">
        <div className="flex justify-center mb-4">
          <CheckCircle className="h-16 w-16 text-green-500" />
        </div>
        <h1 className="text-2xl font-semibold text-gray-900">Success!</h1>
        <p className="text-gray-600 mt-2">
          Your request has been processed successfully.
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-800">
            You have been successfully logged in to your business account. You
            can now access all your business tools and features.
          </p>
        </div>

        <div className="space-y-3">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            Continue to Dashboard
          </Button>

          <Button variant="outline" className="w-full bg-transparent">
            View Account Settings
          </Button>
        </div>

        <div className="text-center pt-4">
          <p className="text-sm text-gray-500">
            Need help?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Contact Support
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
