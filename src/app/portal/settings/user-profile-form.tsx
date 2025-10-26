"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { SessionResponse } from "@/data/auth";
import z from "zod";
import { useAppContext } from "@/contexts/AppContext";
import { FileWithPreview } from "@/components/ImageUploader/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { QueryKeys } from "@/data/query_keys";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

interface UserFormProps {
  auth?: SessionResponse | null;
}

const formSchema = z.object({
  name: z.string().min(1).max(50),
  username: z.string().min(1).max(50),
  image: z.string().max(256).optional(),
  email: z.string().email().optional(),
  phone_number: z.string().max(20).optional(),
});

export function UserProfileForm(props: UserFormProps) {
  const { auth } = props;
  const [, setLoading] = useState(false);
  const [, setIsUploading] = useState(false);

  const [logoUrl, setLogoUrl] = useState<FileWithPreview | null>(null);
  const { moduleCtx } = useAppContext();

  const user = auth?.user;

  const defaultValues = {
    name: user?.name || "",
    username: user?.username || "",
    image: user?.image || "",
    email: user?.email || "",
    phone_number: user?.phone_number || "",
  } as z.infer<typeof formSchema>;

  const queryClient = useQueryClient();
  const form = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      await queryClient.invalidateQueries({
        predicate: (query) => query.queryKey?.includes(QueryKeys.me),
      });

      form.reset(defaultValues);

      toast.success("Profile updated successfully.");
      console.log("Profile updated", data);
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!moduleCtx?.vfs) {
      toast.error("File upload not supported");
      return;
    }

    const file = e.target.files?.[0];
    if (file) {
      // Check file size
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File size exceeds 2MB limit");
        return;
      }

      setIsUploading(true);
      try {
        // Upload the file to the server
        const res = await moduleCtx.vfs.upload({
          file,
        });

        if (!res) {
          toast.error("Failed to upload file");
          return;
        }

        // and get back a URL to display the image
        const imageUrl = URL.createObjectURL(file);
        // setProfile({ ...profile, photo_url: res.url || imageUrl });
        setLogoUrl({
          file,
          preview: imageUrl,
        });
      } catch (error) {
        const err = error as Error;
        toast.error(err.message || "Failed to upload file");
      } finally {
        setIsUploading(false);
      }
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 p-4">
        <div className="flex items-center gap-6">
          <div className="relative">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src={logoUrl?.preview || user?.image || ""}
                alt="Profile picture"
              />
              <AvatarFallback>
                {getInitials(user?.name || "User")}
              </AvatarFallback>
            </Avatar>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
            >
              <Camera className="h-4 w-4" />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </Button>
          </div>
          <div>
            <h3 className="text-lg font-medium">Profile Picture</h3>
            <p className="text-sm text-muted-foreground">
              Click the camera icon to upload a new profile picture
            </p>
          </div>
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => {
            return (
              <FormItem className="">
                <FormLabel className="flex items-center">
                  Name <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={`Enter name`}
                    {...field}
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />
      </form>
    </Form>
    // <form onSubmit={handleSubmit} className="space-y-6">
    //     <div className="flex items-center gap-6">
    //         <div className="relative">
    //             <Avatar className="h-20 w-20">
    //                 <AvatarImage
    //                     src={profile.avatar || '/placeholder.svg'}
    //                     alt="Profile picture"
    //                 />
    //                 <AvatarFallback>
    //                     {profile.firstName[0]}
    //                     {profile.lastName[0]}
    //                 </AvatarFallback>
    //             </Avatar>
    //             <Button
    //                 type="button"
    //                 size="sm"
    //                 variant="secondary"
    //                 className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
    //             >
    //                 <Camera className="h-4 w-4" />
    //             </Button>
    //         </div>
    //         <div>
    //             <h3 className="text-lg font-medium">Profile Picture</h3>
    //             <p className="text-sm text-muted-foreground">
    //                 Click the camera icon to upload a new profile picture
    //             </p>
    //         </div>
    //     </div>

    //     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    //         <div className="space-y-2">
    //             <Label htmlFor="firstName">First Name</Label>
    //             <Input
    //                 id="firstName"
    //                 value={profile.firstName}
    //                 onChange={(e) =>
    //                     handleInputChange('firstName', e.target.value)
    //                 }
    //                 required
    //             />
    //         </div>
    //         <div className="space-y-2">
    //             <Label htmlFor="lastName">Last Name</Label>
    //             <Input
    //                 id="lastName"
    //                 value={profile.lastName}
    //                 onChange={(e) =>
    //                     handleInputChange('lastName', e.target.value)
    //                 }
    //                 required
    //             />
    //         </div>
    //     </div>

    //     <div className="space-y-2">
    //         <Label htmlFor="email">Email Address</Label>
    //         <Input
    //             id="email"
    //             type="email"
    //             value={profile.email}
    //             onChange={(e) => handleInputChange('email', e.target.value)}
    //             required
    //         />
    //     </div>

    //     <div className="space-y-2">
    //         <Label htmlFor="phone">Phone Number</Label>
    //         <Input
    //             id="phone"
    //             type="tel"
    //             value={profile.phone}
    //             onChange={(e) => handleInputChange('phone', e.target.value)}
    //         />
    //     </div>

    //     <div className="space-y-2">
    //         <Label htmlFor="bio">Bio</Label>
    //         <Textarea
    //             id="bio"
    //             value={profile.bio}
    //             onChange={(e) => handleInputChange('bio', e.target.value)}
    //             placeholder="Tell us about yourself..."
    //             rows={4}
    //         />
    //     </div>

    //     <Button
    //         type="submit"
    //         disabled={isLoading}
    //         className="w-full md:w-auto"
    //     >
    //         <Save className="h-4 w-4 mr-2" />
    //         {isLoading ? 'Saving...' : 'Save Changes'}
    //     </Button>
    // </form>
  );
}
