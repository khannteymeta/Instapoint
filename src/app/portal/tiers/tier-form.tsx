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
  FormDescription,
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
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";

import { Textarea } from "@/components/ui/textarea";
import { Trans } from "@/components/translator";
import { TierAPI, TierResponse } from "@/data/business/tier";
import CreatableSelect from "@/components/creatable-select";

interface TierFormProps {
  row?: TierResponse | null;
  data?: TierResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().max(200).optional(),
  min_points: z.coerce.number().min(1),
  max_points: z.coerce.number().min(1),
  rate: z.coerce.number().min(0).default(0),
  is_active: z.boolean().default(true),
  upgrade_tier_id: z.number().optional().nullable(),
});

export default function TierForm(props: TierFormProps) {
  const { showForm, setShowForm, row } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {} as z.infer<typeof formSchema>;

  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const form = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const tiers = useQuery({
    queryKey: [QueryKeys.bs.tiers],
    queryFn: () => TierAPI.getAll(),
  });

  useEffect(() => {
    form.reset({
      name: row?.name ?? "",
      description: row?.description ?? "",
      min_points: row?.min_points ?? 0,
      max_points: row?.max_points ?? 0,
      rate: row?.rate ?? 0,
      upgrade_tier_id: row?.upgrade_tier_id,
      is_active: row?.is_active ?? true,
    });
  }, [props.row]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      if (isUpdated) {
        await TierAPI.update(row?.id + "", data);
      } else {
        await TierAPI.create(data);
      }

      await queryClient.invalidateQueries({
        predicate: (query) => query.queryKey?.includes(QueryKeys.bs.tiers),
      });

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(`Tier ${isUpdated ? "updated" : "created"} successfully.`);

      refetchDataTable();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  //   console.log("TierForm row", form.formState.errors);

  // option for the tier name
  const tier_options =
    tiers.data?.map((item) => ({
      value: item.id,
      label: item.name,
    })) || [];

  return (
    <Dialog open={showForm} onOpenChange={setShowForm}>
      <DialogContent className="md:min-w-[720px]">
        <DialogHeader>
          <DialogTitle>{isUpdated ? `Update Tier` : `Create Tier`}</DialogTitle>
          {!isUpdated && (
            <DialogDescription>Register a new Tier</DialogDescription>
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
                name="description"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Description <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={`Describe more details...`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="min_points"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Minimum Point <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={`Enter point required`}
                        {...field}
                        value={field.value ?? ""}
                        // onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="max_points"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Maximum Point <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={`Enter point required`}
                        {...field}
                        value={field.value ?? ""}
                        // onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rate"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Rate <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={`Enter rate`}
                        {...field}
                        value={field.value ?? ""}
                        // onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="upgrade_tier_id"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Upgrade Tier</FormLabel>
                    <FormControl>
                      <CreatableSelect
                        {...field}
                        placeholder={`Select upgrade tier`}
                        value={field.value ?? ""}
                        options={tier_options}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="is_active"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        <Trans>Is Active</Trans>
                      </FormLabel>
                      <FormDescription>
                        <Trans>
                          Indicates if the merchant is active or not.
                        </Trans>
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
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
