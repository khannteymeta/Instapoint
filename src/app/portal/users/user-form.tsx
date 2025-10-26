import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { QueryKeys } from "@/data/query_keys";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2Icon, SaveIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { refetchDataTable } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trans } from "@/components/translator";
import { UserAPI, UserResponse } from "@/data/user";
import { useAppContext } from "@/contexts/AppContext";
import CreatableSelect from "@/components/creatable-select";
import { MerchantAPI } from "@/data/backoffice/merchant";

interface UserFormProps {
  row?: UserResponse | null;
  data?: UserResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(1).max(50),
  merchant_id: z.string().max(100).optional(),
  email: z.string().email(),
  username: z.string().min(1).max(50),
  password: z.string().min(6).max(100),
  role: z.string().min(1).max(50),
});

const formUpdateSchema = z.object({
  name: z.string().min(1).max(50),
  merchant_id: z.string().max(100).optional(),
  email: z.string().email(),
  username: z.string().min(1).max(50),
  password: z.string().max(100).optional(),
  role: z.string().min(1).max(50),
});

export default function UserForm(props: UserFormProps) {
  const { isBo } = useAppContext();
  const { showForm, setShowForm, row } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {
    name: "",
    email: "",  
    phone_number: "",
    username: "",
    merchant_id: row?.merchant_id || "",
    password: "",
    role: row?.role || "",
  } as z.infer<typeof formSchema>;

  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const form = useForm({
    defaultValues,
    resolver: zodResolver(isUpdated ? formUpdateSchema : formSchema),
  });

  useEffect(() => {
    form.reset({
      name: row?.name ?? "",
      email: row?.email ?? "",
      username: row?.username ?? "",
      merchant_id: row?.merchant_id || "",
      password: "",
      role: row?.role || "",
    });
  }, [props.row]);

  const onSubmit = async (
    data: z.infer<typeof formSchema> | z.infer<typeof formUpdateSchema>
  ) => {
    setLoading(true);

    try {
      if (isUpdated) {
        await UserAPI.update(row?.id + "", data, { is_bo: isBo });
      } else {
        await UserAPI.create(data, { is_bo: isBo });
      }

      await queryClient.invalidateQueries({
        predicate: (query) => query.queryKey?.includes(QueryKeys.bo.users),
      });

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(`User ${isUpdated ? "updated" : "created"} successfully.`);

      refetchDataTable();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // merchant options
  const merchants = useQuery({
    queryKey: [QueryKeys.bo.merchants],
    queryFn: () => MerchantAPI.getAll(),
  });

  return (
    <Dialog open={showForm} onOpenChange={setShowForm}>
      <DialogContent className="md:min-w-[720px]">
        <DialogHeader>
          <DialogTitle>{isUpdated ? `Update User` : `Create User`}</DialogTitle>
          {!isUpdated && (
            <DialogDescription>Register a new user</DialogDescription>
          )}
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-8rem)]">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-8 p-4"
            >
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

              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="flex items-center">
                      Username <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={`Enter username`}
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isBo && (
                <FormField
                  control={form.control}
                  name="merchant_id"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>
                        Merchant <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <CreatableSelect
                          {...field}
                          placeholder={`Select merchant`}
                          value={field.value || ""}
                          options={
                            merchants.data?.map((m) => ({
                              value: m.id,
                              label: m.name,
                            })) || []
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="flex items-center">
                      Email <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={`Enter email`}
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Password <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder={`Enter password`}
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Role <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      {/* <Input
                        placeholder={`Enter role`}
                        {...field}
                        value={field.value || ""}
                      /> */}
                      <CreatableSelect
                        {...field}
                        value={field.value || ""}
                        options={[
                          {
                            value: "superadmin",
                            label: "Super Admin",
                          },
                          {
                            value: "admin",
                            label: "Admin",
                          },
                        ]}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  type="button"
                >
                  <Trans>Close</Trans>
                </Button>

                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <Loader2Icon className="animate-spin w-5 h-5 mr-1" />
                  ) : (
                    <SaveIcon className="w-5 h-5 mr-2" />
                  )}
                  <Trans>Save</Trans>
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
