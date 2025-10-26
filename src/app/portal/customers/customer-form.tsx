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
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2Icon, SaveIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { refetchDataTable } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

import { Trans } from "@/components/translator";
import { CustomerAPI, CustomerResponse } from "@/data/business/customer";
import CreatableSelect from "@/components/creatable-select";
import { TierAPI } from "@/data/business/tier";
import { BSCustomerGroupAPI } from "@/data/business/customer_group";

interface CustomerFormProps {
  row?: CustomerResponse | null;
  data?: CustomerResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(1).max(50),
  email: z.string().email(),
  phone_number: z.string().min(1).max(15),
  password: z.string().min(6).max(100),
  gender: z.string().min(1).max(10),
  dob: z.string().min(1).optional(),
  customer_group_id: z.coerce.number(),
  merchant_tier: z.object({
    tier_id: z.string().optional(),
    loyalty_points: z.coerce.number().optional(),
  }),
});

const formUpdateSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(50, { message: "Name must be at most 50 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone_number: z
    .string()
    .max(15, { message: "Phone number must be at most 15 characters" }),
  password: z
    .string()
    .max(100, { message: "Password must be at most 100 characters" }),
  gender: z
    .string()
    .max(10, { message: "Gender must be at most 10 characters" }),
  dob: z.string().optional(),
  customer_group_id: z.coerce.number({
    invalid_type_error: "Customer group is required",
  }),
  merchant_tier: z.object({
    tier_id: z.string().optional(),
    loyalty_points: z.coerce.number({
      invalid_type_error: "Loyalty points must be a number",
    }),
  }),
});

export default function CustomerForm(props: CustomerFormProps) {
  const { showForm, setShowForm, row } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {} as z.infer<typeof formSchema>;

  const [loading, setLoading] = useState(false);
  const form = useForm({
    defaultValues,
    resolver: zodResolver(isUpdated ? formUpdateSchema : formSchema),
  });

  const customers = useQuery({
    queryKey: [QueryKeys.bs.customers],
    queryFn: () => CustomerAPI.getAll(),
  });

  const tiers = useQuery({
    queryKey: [QueryKeys.bs.tiers],
    queryFn: () => TierAPI.getAll(),
  });

  const customerGroups = useQuery({
    queryKey: [QueryKeys.bs.customerGroups],
    queryFn: () => BSCustomerGroupAPI.getAll(),
  });

  useEffect(() => {
    form.reset({
      name: row?.name ?? "",
      email: row?.email ?? "",
      phone_number: row?.phone_number ?? "",
      password: "",
      gender: row?.gender ?? "",
      dob: row?.dob ?? "",
      customer_group_id: row?.customer_group_id ?? 0,
      merchant_tier: {
        tier_id: row?.merchant_tier?.tier_id ?? "",
        loyalty_points: row?.merchant_tier?.loyalty_points ?? 0,
      },
    });
  }, [props.row]);

  const onSubmit = async (
    data: z.infer<typeof formSchema> | z.infer<typeof formUpdateSchema>
  ) => {
    setLoading(true);
    try {
      if (isUpdated) {
        await CustomerAPI.update(row?.id + "", data);
      } else {
        // Ensure password is always a string for create
        const createData = { ...data, password: data.password ?? "" };
        await CustomerAPI.create(createData);
      }

      // await queryClient.invalidateQueries({
      //   predicate: (query) => query.queryKey?.includes(QueryKeys.bs.customers),
      // });

      customers.refetch();

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(
        `Customer ${isUpdated ? "updated" : "created"} successfully.`
      );

      refetchDataTable();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  console.log("CustomerForm row", form.formState.errors);

  const tier_options =
    tiers.data?.map((item) => ({
      value: item.id.toString(),
      label: item.name,
    })) || [];

  const customer_group_options =
    customerGroups.data?.map((item) => ({
      value: item.id.toString(),
      label: item.name,
    })) || [];

  return (
    <Dialog open={showForm} onOpenChange={setShowForm}>
      <DialogContent className="md:min-w-[720px]">
        <DialogHeader>
          <DialogTitle>
            {isUpdated ? `Update Customer` : `Create Customer`}
          </DialogTitle>
          {!isUpdated && (
            <DialogDescription>
              Register a new Customer, Please Create a Default Tier First Before
              Creating a Customer
            </DialogDescription>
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
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Email <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder={`Enter email`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone_number"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Phone Number <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder={`Enter phone number`}
                        {...field}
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
                      Password <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder={`Enter password`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Date of Birth <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        placeholder={`Select date of birth`}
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
                name="customer_group_id"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Customer Group</FormLabel>
                    <FormControl>
                      <CreatableSelect
                        {...field}
                        placeholder={`Select customer group`}
                        value={field.value || ""}
                        options={customer_group_options}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="merchant_tier.tier_id"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Tier <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <CreatableSelect
                        {...field}
                        placeholder={`Select or create tier`}
                        value={field.value || ""}
                        options={tier_options}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="merchant_tier.loyalty_points"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Loyalty Points <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={`Enter loyalty points`}
                        // value={field.value || ""}
                        {...field}
                        // onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Gender <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      {/* <Input
                        type="text"
                        placeholder={`Enter gender`}
                        {...field}
                        value={field.value || ""}
                      /> */}
                      <CreatableSelect
                        {...field}
                        placeholder={`Select gender`}
                        value={field.value || ""}
                        options={[
                          { value: "Male", label: "Male" },
                          { value: "Female", label: "Female" },
                          { value: "Other", label: "Other" },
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
