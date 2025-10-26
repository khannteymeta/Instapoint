"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserProfileForm } from "./user-profile-form";
import { MerchantProfileForm } from "./merchant-profile-form";
import { PasswordChangeForm } from "./password-change-form";
import { User, Store, Lock } from "lucide-react";
import { useAppContext } from "@/contexts/AppContext";
import Loading from "@/components/Loading";

export function View() {
  const { auth, isBo } = useAppContext();

  if (!auth) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account and merchant profile settings
        </p>
      </div>

      <Tabs defaultValue="user-profile" className="space-y-6">
        <TabsList
          className={`grid w-full ` + (isBo ? "grid-cols-2" : "grid-cols-3")}
        >
          <TabsTrigger value="user-profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            User Profile
          </TabsTrigger>

          {!isBo && (
            <TabsTrigger
              value="merchant-profile"
              className="flex items-center gap-2"
            >
              <Store className="h-4 w-4" />
              Merchant Profile
            </TabsTrigger>
          )}

          <TabsTrigger value="security" className="flex items-center gap-2">
            <Lock className="h-4 w-4" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="user-profile">
          <Card>
            <CardHeader>
              <CardTitle>User Profile</CardTitle>
              <CardDescription>
                Update your personal information and account details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <UserProfileForm auth={auth} />
            </CardContent>
          </Card>
        </TabsContent>

        {!isBo && (
          <TabsContent value="merchant-profile">
            <Card>
              <CardHeader>
                <CardTitle>Merchant Profile</CardTitle>
                <CardDescription>
                  Manage your business information and merchant settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MerchantProfileForm />
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Update your password and security preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PasswordChangeForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
