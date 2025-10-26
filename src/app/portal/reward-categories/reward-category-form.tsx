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

import { Textarea } from "@/components/ui/textarea";
import { Trans } from "@/components/translator";
import {
  BSCategoryAPI,
  CategoryResponse,
} from "@/data/business/reward_category";
import { useAppContext } from "@/contexts/AppContext";
import { BOCategoryAPI } from "@/data/backoffice/reward_category";

interface RewardCategoryFormProps {
  row?: CategoryResponse | null;
  data?: CategoryResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().max(200).optional(),
  merchant_id: z.string().max(100).optional(),
  sort_order: z.number().nullable(),
});

export default function RewardCategoryForm(props: RewardCategoryFormProps) {
  const { isBo } = useAppContext();
  const { showForm, setShowForm, row } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {} as z.infer<typeof formSchema>;

  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const form = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const merchants = useQuery({
    queryKey: [QueryKeys.bs.merchants],
    queryFn: () => (isBo ? BOCategoryAPI.getAll() : BSCategoryAPI.getAll()),
  });

  useEffect(() => {
    form.reset({
      name: row?.name ?? "",
      description: row?.description ?? "",
      sort_order: row?.sort_order ?? null,
      merchant_id: row?.merchant_id ?? "",
    });
  }, [props.row]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      if (isUpdated) {
        await (isBo ? BOCategoryAPI : BSCategoryAPI).update(row?.id + "", data);
      } else {
        const createData = {
          ...data,
          merchant_id: data.merchant_id || null,
          is_active: true,
        };
        await (isBo ? BOCategoryAPI : BSCategoryAPI).create(createData);
      }

      await queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey?.includes(QueryKeys.bs.rewardCategories),
      });

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(
        `Reward Category ${isUpdated ? "updated" : "created"} successfully.`
      );

      refetchDataTable();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <Dialog open={showForm} onOpenChange={setShowForm}>
      <DialogContent className="md:min-w-[720px]">
        <DialogHeader>
          <DialogTitle>
            {isUpdated ? `Update Category` : `Create Category`}
          </DialogTitle>
          {!isUpdated && (
            <DialogDescription>Register a new Category</DialogDescription>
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
                name="sort_order"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Sort Order <span className="text-red-500">*</span>{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={`Enter sort order`}
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* <FormField
                control={form.control}
                name="merchant_id"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Merchant</FormLabel>
                    <FormControl>
                      <CreatableSelect
                        {...field}
                        placeholder={`Select merchant`}
                        value={field.value || ""}
                        options={merchant_options}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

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
