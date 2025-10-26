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
import { useQueryClient } from "@tanstack/react-query";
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
import { RewardAPI, RewardResponse } from "@/data/business/reward";
import { BSCategoryAPI } from "@/data/business/reward_category";
import { useQuery } from "@tanstack/react-query";
import CreatableSelect from "@/components/creatable-select";

interface RewardFormProps {
  row?: RewardResponse | null;
  data?: RewardResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(1, "Name is required")
    .max(50, "Name must be at most 50 characters"),
  description: z
    .string()
    .max(200, "Description must be at most 200 characters")
    .optional(),
  points_required: z.coerce
    .number({ required_error: "Points required is required" })
    .min(1, "Points required must be at least 1"),
  stock_quantity: z.coerce
    .number({ required_error: "Stock quantity is required" })
    .min(1, "Stock quantity must be at least 1"),
  image_url: z.string().optional(),
  category_id: z.coerce
    .number({ required_error: "Category is required" })
    .min(1, "Please select a category"),
  is_active: z.boolean().default(true),
  merchant_id: z.string({ required_error: "Merchant is required" }),
});

export default function RewardForm(props: RewardFormProps) {
  const { showForm, setShowForm, row } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {
    name: "",
    description: "",
    points_required: 0,
    stock_quantity: 0,
    image_url: "",
    is_active: true,
    merchant_id: "",
    category_id: 0,
  } as unknown as z.infer<typeof formSchema>;

  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const form = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const categories = useQuery({
    queryKey: [QueryKeys.bs.rewardCategories],
    queryFn: () => BSCategoryAPI.getAll(),
  });

  useEffect(() => {
    form.reset({
      name: row?.name ?? "",
      description: row?.description ?? "",
      points_required: row?.points_required ?? 0,
      stock_quantity: row?.stock_quantity ?? 0,
      image_url: row?.image_url ?? "",
      category_id: row?.category_id ?? 0,
      is_active: row?.is_active ?? true,
      merchant_id: row?.merchant_id ?? "",
    });
  }, [props.row]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      if (isUpdated) {
        await RewardAPI.update(row?.id + "", data);
      } else {
        await RewardAPI.create(data);
      }

      await queryClient.invalidateQueries({
        predicate: (query) => query.queryKey?.includes(QueryKeys.bs.rewards),
      });

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(
        `Reward ${isUpdated ? "updated" : "created"} successfully.`
      );

      refetchDataTable();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const category_options =
    categories.data?.map((item) => ({
      value: item.id.toString(),
      label: item.name,
    })) || [];

  return (
    <Dialog open={showForm} onOpenChange={setShowForm}>
      <DialogContent className="md:min-w-[720px]">
        <DialogHeader>
          <DialogTitle>
            {isUpdated ? `Update Reward` : `Create Reward`}
          </DialogTitle>
          {!isUpdated && (
            <DialogDescription>Register a new reward</DialogDescription>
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
                name="points_required"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Point Required <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={`Enter point required`}
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="stock_quantity"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Stock Quantity <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={`Enter stock quantity`}
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* <FormField
                control={form.control}
                name="image_url"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Image <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input type="file" accept="image/*" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

              <FormField
                control={form.control}
                name="category_id"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Reward Category</FormLabel>
                    <FormControl>
                      <CreatableSelect
                        {...field}
                        placeholder={`Select reward category`}
                        value={field.value || ""}
                        options={category_options}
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
