import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { QueryKeys } from '@/data/query_keys';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Loader2Icon, SaveIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { ScrollArea } from '@/components/ui/scroll-area';

import { Trans } from '@/components/translator';
import CreatableSelect from '@/components/creatable-select';
import { ApiKeyAPI, ApiKeyResponse } from '@/data/backoffice/apikey';
import { MerchantAPI } from '@/data/backoffice/merchant';

interface ApiKeyFormProps {
    row?: ApiKeyResponse | null;
    data?: ApiKeyResponse[];
    showForm: boolean;
    setShowForm: (value: boolean) => void;
}

const formSchema = z.object({
    name: z.string().min(1).max(50),
    scopes: z.string().min(1).max(255),
    merchant_id: z.string().min(1).max(255),
});

export default function ApiKeyForm(props: ApiKeyFormProps) {
    const { showForm, setShowForm, row } = props;
    const isUpdated = !!row?.id;

    const defaultValues = {} as z.infer<typeof formSchema>;

    const [loading, setLoading] = useState(false);
    const form = useForm({
        defaultValues,
        resolver: zodResolver(formSchema),
    });

    const queryClient = useQueryClient();
    const apiKeys = useQuery({
        queryKey: [QueryKeys.bo.apikeys],
        queryFn: () => ApiKeyAPI.getAll(),
    });

    const merchants = useQuery({
        queryKey: [QueryKeys.bo.merchants],
        queryFn: () => MerchantAPI.getAll(),
    });

    useEffect(() => {
        form.reset({
            name: row?.name ?? '',
            scopes: row?.scopes ?? '',
            merchant_id: row?.merchant_id ?? '',
        });
    }, [props.row]);

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        setLoading(true);

        try {
            if (isUpdated) {
                await ApiKeyAPI.update(row?.id + '', data);
            } else {
                await ApiKeyAPI.create(data);
            }

            apiKeys.refetch();

            form.reset(defaultValues);
            setShowForm(false);

            toast.success(
                `API Key ${isUpdated ? 'updated' : 'created'} successfully.`
            );

            queryClient.invalidateQueries({ queryKey: [QueryKeys.bo.apikeys] });
        } catch (_) {
          //@typescript-eslint/no-explicit-any
          toast.error("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    const merchant_options =
        merchants.data?.map((item) => ({
            value: item.id.toString(),
            label: item.name,
        })) || [];

    return (
        <Dialog open={showForm} onOpenChange={setShowForm}>
            <DialogContent className="md:min-w-[720px]">
                <DialogHeader>
                    <DialogTitle>
                        {isUpdated ? `Update API Key` : `Create API Key`}
                    </DialogTitle>
                    {!isUpdated && (
                        <DialogDescription>
                            Register a new API Key, Please Create a Default
                            Merchant First Before Creating an API Key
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
                                                Name{' '}
                                                <span className="text-red-500">
                                                    *
                                                </span>
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder={`Enter name`}
                                                    {...field}
                                                    value={field.value || ''}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    );
                                }}
                            />

                            <FormField
                                control={form.control}
                                name="scopes"
                                render={({ field }) => (
                                    <FormItem className="space-y-2">
                                        <FormLabel>
                                            Scopes{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>{' '}
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder={`e.g. read:users, write:users`}
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="merchant_id"
                                render={({ field }) => (
                                    <FormItem className="space-y-2">
                                        <FormLabel>
                                            Merchant{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>{' '}
                                        </FormLabel>
                                        <FormControl>
                                            <CreatableSelect
                                                {...field}
                                                placeholder={`Select or create merchant`}
                                                value={field.value || ''}
                                                options={merchant_options}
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
