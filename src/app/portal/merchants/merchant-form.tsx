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

import { MerchantAPI, MerchantResponse } from "@/data/backoffice/merchant";
import { Textarea } from "@/components/ui/textarea";
import { Trans } from "@/components/translator";
import SingleImageUploader from "@/components/SingleImageUploader";
import { FileWithPreview } from "@/components/ImageUploader/types";
import { useAppContext } from "@/contexts/AppContext";

interface MerchantFormProps {
  row?: MerchantResponse | null;
  data?: MerchantResponse[];
  showForm: boolean;
  setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(1).max(50),
  logo: z.string().max(256).optional(),
  description: z.string().max(256).optional(),
  is_active: z.boolean(),
});

export default function MerchantForm(props: MerchantFormProps) {
  const { showForm, setShowForm, row } = props;
  const isUpdated = !!row?.id;

  const defaultValues = {
    name: row?.name || "",
    is_active: row?.is_active || true,
    logo: row?.logo || "",
    description: row?.description || "",
  } as z.infer<typeof formSchema>;

  const [logoUrl, setLogoUrl] = useState<FileWithPreview | null>(null);
  const { moduleCtx } = useAppContext();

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
      logo: row?.logo ?? "",
      is_active: row?.is_active ?? true,
    });
  }, [props.row]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      if (logoUrl && !moduleCtx?.vfs) {
        toast.error("File upload is not supported.");
        return;
      }

      if (logoUrl?.file) {
        const uploaded = await moduleCtx?.vfs?.upload({
          file: logoUrl?.file,
        });

        if (!uploaded) {
          toast.error("Failed to upload logo.");
          return;
        }

        data.logo = uploaded.url;
      }

      if (isUpdated) {
        await MerchantAPI.update(row?.id + "", data);
      } else {
        await MerchantAPI.create(data);
      }

      await queryClient.invalidateQueries({
        predicate: (query) => query.queryKey?.includes(QueryKeys.bo.merchants),
      });

      form.reset(defaultValues);
      setShowForm(false);

      toast.success(
        `Merchant ${isUpdated ? "updated" : "created"} successfully.`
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
            {isUpdated ? `Update Merchant` : `Create Merchant`}
          </DialogTitle>
          {!isUpdated && (
            <DialogDescription>Register a new merchant</DialogDescription>
          )}
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-8rem)]">
          <div className="flex justify-center mb-6">
            <SingleImageUploader
              onImageChange={setLogoUrl}
              initialImage={{
                preview: defaultValues.logo || "",
                isUploaded: true,
              }}
              imgCropperProps={{
                aspect: 1 / 1,
              }}
              isAvatar={true}
            />
          </div>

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
                    <FormLabel>Description</FormLabel>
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
