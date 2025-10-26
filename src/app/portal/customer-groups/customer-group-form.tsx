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

import {
  BSCustomerGroupAPI,
  CustomerGroupResponse,
} from "@/data/business/customer_group";
import CreatableSelect from "@/components/creatable-select";

interface CustomerGroupFormProps {
  row?: CustomerGroupResponse | null;
  data?: CustomerGroupResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().max(200).optional(),
  is_active: z.boolean().default(true),
  parent_id: z.coerce.number().min(0).optional(),
});

export default function CustomerGroupForm(props: CustomerGroupFormProps) {
  const { showForm, setShowForm, row, data } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {
    name: "",
    description: "",
    is_active: true,
    parent_id: 0,
  } as z.infer<typeof formSchema>;

  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const form = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    form.reset({
      name: row?.name ?? "",
      description: row?.description ?? "",
      is_active: row?.is_active ?? true,
      parent_id: row?.parent_id ?? 0,
    });
  }, [props.row]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      if (isUpdated) {
        await BSCustomerGroupAPI.update(row?.id + "", data);
      } else {
        await BSCustomerGroupAPI.create(data);
      }

      // Invalidate query and refetch
      await queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey?.includes(QueryKeys.bs.customerGroups),
      });

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(
        `Customer Group ${isUpdated ? "updated" : "created"} successfully.`
      );

      refetchDataTable();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Get parent group options (exclude current group to prevent circular reference)
  const parentOptions = data?.filter((group) => group.id !== row?.id) || [];

  const parent_option = parentOptions.map((group) => ({
    value: group.id,
    label: group.name,
  }));
  return (
    <Dialog open={showForm} onOpenChange={setShowForm}>
      <DialogContent className="md:min-w-[720px]">
        <DialogHeader>
          <DialogTitle>
            {isUpdated ? `Update Customer Group` : `Create Customer Group`}
          </DialogTitle>
          {!isUpdated && (
            <DialogDescription>Register a new Customer Group</DialogDescription>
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
                          placeholder={`Enter customer group name`}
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
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={`Describe the customer group...`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="parent_id"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Parent Group</FormLabel>
                    <FormControl>
                      <CreatableSelect
                        {...field}
                        value={field.value || ""}
                        options={parent_option}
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
                      <FormLabel className="text-base">Active Status</FormLabel>
                      <div className="text-sm text-muted-foreground">
                        Enable or disable this customer group
                      </div>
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
