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
import { RedemptionAPI, RedemptionResponse } from "@/data/business/redemption";
import CreatableSelect from "@/components/creatable-select";
import { RewardAPI } from "@/data/business/reward";
import { CustomerAPI } from "@/data/business/customer";

interface RedemptionFormProps {
  row?: RedemptionResponse | null;
  data?: RedemptionResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  reward_id: z.number().min(1).max(50),
  customer_id: z.string().min(1).max(50),
  // redemp_name: z.string().min(0).max(100).optional(),
});

export default function RedemptionForm(props: RedemptionFormProps) {
  const { showForm, setShowForm, row } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {} as z.infer<typeof formSchema>;

  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const form = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const rewards = useQuery({
    queryKey: [QueryKeys.bs.rewards],
    queryFn: () => RewardAPI.getAll(),
  });

  const customers = useQuery({
    queryKey: [QueryKeys.bs.customers],
    queryFn: () => CustomerAPI.getAll(),
  });

  useEffect(() => {
    form.reset({
      // redemp_name: row?.redemp_name || "",
      reward_id: row?.reward_id,
      customer_id: row?.customer_id ?? "",
    });
  }, [props.row]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      if (isUpdated) {
        await RedemptionAPI.update(row?.id + "", data);
      } else {
        await RedemptionAPI.create(data);
      }

      await queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey?.includes(QueryKeys.bs.redemptions),
      });

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(
        `Redemption ${isUpdated ? "updated" : "created"} successfully.`
      );

      refetchDataTable();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  //   console.log("TierForm row", form.formState.errors);

  // option for the reward
  const reward_option =
    rewards.data?.map((item) => ({
      value: item.id,
      label: item.name,
    })) || [];

  const customer_option =
    customers.data?.map((item) => ({
      value: item.id,
      label: item.name,
    })) || [];

  return (
    <Dialog open={showForm} onOpenChange={setShowForm}>
      <DialogContent className="md:min-w-[720px]">
        <DialogHeader>
          <DialogTitle>
            {isUpdated ? `Update Redemption` : `Create Redemption`}
          </DialogTitle>
          {!isUpdated && (
            <DialogDescription>Register a new Redemption</DialogDescription>
          )}
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-8rem)]">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-8 p-4"
            >
              {/* <FormField
                control={form.control}
                name="redemp_name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Redemption Name <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="string"
                        placeholder={`Enter redemption name`}
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

              <FormField
                control={form.control}
                name="reward_id"
                render={({ field }) => {
                  console.log("Reward ID field", field);
                  return (
                    <FormItem className="space-y-2">
                      <FormLabel>
                        Reward ID <span className="text-red-500">*</span>{" "}
                      </FormLabel>
                      <FormControl>
                        <CreatableSelect
                          {...field}
                          placeholder={`Select reward`}
                          value={field.value || ""}
                          options={reward_option}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              />

              <FormField
                control={form.control}
                name="customer_id"
                render={({ field }) => (
                  console.log("Customer ID field", field),
                  (
                    <FormItem className="space-y-2">
                      <FormLabel>
                        Customer ID <span className="text-red-500">*</span>{" "}
                      </FormLabel>
                      <FormControl>
                        <CreatableSelect
                          {...field}
                          value={field.value || ""}
                          options={customer_option}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )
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
