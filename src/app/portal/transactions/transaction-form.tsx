"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";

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
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Search,
  User,
  Award,
  Gift,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import { QueryKeys } from "@/data/query_keys";
import { CustomerAPI, CustomerResponse } from "@/data/business/customer";
import { RedemptionAPI } from "@/data/business/redemption";
import {
  TransactionAPI,
  TransactionResponse,
  CreateTransactionRequest,
  RedeemTransactionRequest,
  TransactionType,
} from "@/data/business/transaction";
import { randomString } from "@/lib/utils";

interface TransactionFormProps {
  row?: TransactionResponse | null;
  showForm: boolean;
  setShowForm: (value: boolean) => void;
  type: "EARN" | "REDEEM";
  onSuccess?: () => void;
}

const earnFormSchema = z.object({
  customer_id: z.string().max(100),
  amount: z.coerce.number().min(0, "Amount must be positive"),
  reference_id: z.string().optional(),
});

const redeemFormSchema = z.object({
  redemption_code: z.string().min(1, "Redemption code is required"),
  reference_id: z.string().optional(),
});

type EarnFormData = z.infer<typeof earnFormSchema>;
type RedeemFormData = z.infer<typeof redeemFormSchema>;

export default function TransactionForm(props: TransactionFormProps) {
  const { showForm, setShowForm, type, onSuccess } = props;

  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerResponse | null>(null);

  //@typescript-eslint/no-explicit-any
  const [validatedRedemption, setValidatedRedemption] = useState<any>(null);
  const [error, setError] = useState("");

  const earnForm = useForm<EarnFormData>({
    resolver: zodResolver(earnFormSchema),
    defaultValues: {
      customer_id: "",
      amount: 0,
      reference_id: "",
    },
  });

  const redeemForm = useForm<RedeemFormData>({
    resolver: zodResolver(redeemFormSchema),
    defaultValues: {
      redemption_code: "",
      reference_id: "",
    },
  });

  // const form = type === "EARN" ? earnForm : redeemForm;

  const customers = useQuery({
    queryKey: [QueryKeys.bs.customers],
    queryFn: () => CustomerAPI.getAll(),
  });

  const filteredCustomers =
    customers.data?.filter(
      (customer) =>
        customer.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.id.includes(searchQuery)
    ) || [];

  useEffect(() => {
    // Reset forms when dialog opens/closes or type changes
    if (!showForm) {
      earnForm.reset();
      redeemForm.reset();
      setSelectedCustomer(null);
      setValidatedRedemption(null);
      setError("");
    }
  }, [showForm, type, earnForm, redeemForm]);

  const handleCustomerSelect = (customer: CustomerResponse) => {
    setSelectedCustomer(customer);
    if (type === "EARN") {
      earnForm.setValue("customer_id", customer.id);
    }
    setSearchQuery("");
    setError("");
    setValidatedRedemption(null);
  };

  // Replace the mock validation with actual API call
  const validateRedemptionCode = async () => {
    const code = redeemForm.getValues("redemption_code");
    if (!code) return;

    try {
      setLoading(true);
      setError("");

      const redemption = await RedemptionAPI.getByCode(code);

      if (redemption && redemption.status !== "REDEEMED") {
        // Extract tier information from customer data
        const tier = redemption.customer?.CustomerMerchantTier?.[0]?.Tier;

        setValidatedRedemption({
          valid: true,
          redemption,
          customer: {
            ...redemption.customer,
            loyalty_points: redemption.customer?.loyalty_points || 0,
          },
          reward: redemption.reward,
          tier: tier,
          pointsCost: redemption.points_used,
        });
      } else {
        setError("Invalid, expired, or already redeemed code");
        setValidatedRedemption(null);
      }
    } catch (_) {
      setError("Failed to validate redemption code");
      setValidatedRedemption(null);
    } finally {
      setLoading(false);
    }
  };

  const onSubmitEarn = async (data: EarnFormData) => {
    setLoading(true);
    try {
      const requestData: CreateTransactionRequest = {
        ...data,
        req_id: `earn_${Date.now()}_${randomString(7)}`,
        type: TransactionType.EARN,
      };

      await TransactionAPI.create(requestData);

      toast.success("Transaction created successfully.");
      earnForm.reset();
      setSelectedCustomer(null);
      setShowForm(false);
      onSuccess?.();
    } catch (_) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const onSubmitRedeem = async (data: RedeemFormData) => {
    if (!validatedRedemption) {
      toast.error("Please validate the redemption code first");
      return;
    }

    setLoading(true);
    try {
      const requestData: RedeemTransactionRequest = {
        redemption_code: data.redemption_code,
        reference_id: data.reference_id,
        req_id: `redeem_${Date.now()}_${randomString(7)}`,
      };

      await TransactionAPI.redeem(requestData);

      toast.success("Redemption processed successfully.");
      redeemForm.reset();
      setValidatedRedemption(null);
      setError("");
      setShowForm(false);
      onSuccess?.();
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
          <DialogTitle className="flex items-center">
            {type === "EARN" ? (
              <>
                <Award className="h-5 w-5 mr-2" />
                Award Points
              </>
            ) : (
              <>
                <Gift className="h-5 w-5 mr-2" />
                Redeem Points
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            {type === "EARN"
              ? "Award points to customers for purchases and activities"
              : "Process customer point redemptions using unique codes"}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-8rem)]">
          {type === "EARN" ? (
            <Form {...earnForm}>
              <form
                onSubmit={earnForm.handleSubmit(onSubmitEarn)}
                className="space-y-6"
              >
                {/* Customer Selection */}
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      <Label className="text-sm font-medium">
                        Select Customer
                      </Label>
                    </div>

                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Find a customer by name, email, or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    {/* Search Results */}
                    {searchQuery && (
                      <div className="border rounded-lg max-h-48 overflow-y-auto">
                        {filteredCustomers.length > 0 ? (
                          filteredCustomers.map((customer) => (
                            <div
                              key={customer.id}
                              className="p-3 hover:bg-muted cursor-pointer border-b last:border-b-0"
                              onClick={() => handleCustomerSelect(customer)}
                            >
                              <div className="flex justify-between items-center">
                                <div>
                                  <p className="font-medium">{customer.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {customer.email}
                                  </p>
                                </div>
                                <Badge variant="secondary">
                                  {customer.merchant_tier?.loyalty_points || 0}{" "}
                                  pts
                                </Badge>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-center text-muted-foreground">
                            No customers found
                          </div>
                        )}
                      </div>
                    )}

                    {/* Selected Customer */}
                    {selectedCustomer && (
                      <div className="bg-muted/50 rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">
                              {selectedCustomer.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {selectedCustomer.email}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">
                              Current Balance
                            </p>
                            <p className="font-semibold text-lg">
                              {selectedCustomer.merchant_tier?.loyalty_points}
                              points
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Transaction Details */}
                {selectedCustomer && (
                  <Card>
                    <CardContent className="p-4 space-y-4">
                      <div className="flex items-center">
                        <Award className="h-4 w-4 mr-2" />
                        <Label className="text-sm font-medium">
                          Transaction Details
                        </Label>
                      </div>

                      <FormField
                        control={earnForm.control}
                        name="amount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Amount</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter points amount..."
                                {...field}
                                // onChange={(e) =>
                                //   field.onChange(Number(e.target.value))
                                // }
                                className="text-lg"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={earnForm.control}
                        name="reference_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Reference ID (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="e.g., Order #1234, Receipt #..."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                  </Card>
                )}

                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading || !selectedCustomer}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {loading ? "Processing..." : "Award Points"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          ) : (
            <Form {...redeemForm}>
              <form
                onSubmit={redeemForm.handleSubmit(onSubmitRedeem)}
                className="space-y-6"
              >
                {/* Redemption Code Input */}
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-center">
                      <Gift className="h-4 w-4 mr-2" />
                      <Label className="text-sm font-medium">
                        Enter Redemption Code
                      </Label>
                    </div>

                    <div>
                      <div className="flex gap-2">
                        <FormField
                          control={redeemForm.control}
                          name="redemption_code"
                          render={({ field }) => (
                            <FormItem className="flex-1">
                              <FormControl>
                                <Input
                                  placeholder="Enter redemption code..."
                                  {...field}
                                  onChange={(e) => {
                                    field.onChange(
                                      e.target.value.toUpperCase()
                                    );
                                    setValidatedRedemption(null);
                                    setError("");
                                  }}
                                  className="text-lg font-mono"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button
                          type="button"
                          onClick={validateRedemptionCode}
                          disabled={
                            !redeemForm.watch("redemption_code") || loading
                          }
                          variant="outline"
                        >
                          {loading ? "Validating..." : "Validate"}
                        </Button>
                      </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                      <div className="border border-red-200 bg-red-50 p-3 rounded-lg">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-600 mr-2" />
                          <span className="text-red-800">{error}</span>
                        </div>
                      </div>
                    )}

                    {/* Validated Redemption Details */}
                    {validatedRedemption && (
                      <div className="space-y-4">
                        <div className="border border-green-200 bg-green-50 p-3 rounded-lg">
                          <div className="flex items-center mb-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                            <span className="text-green-800 font-medium">
                              Code validated successfully!
                            </span>
                          </div>
                        </div>

                        {/* Customer Details */}
                        <div className="bg-muted rounded-lg p-4">
                          <h4 className="font-medium mb-3">Customer Details</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Name
                              </p>
                              <p className="font-medium">
                                {validatedRedemption.customer?.name || "N/A"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Email
                              </p>
                              <p className="font-medium">
                                {validatedRedemption.customer?.email || "N/A"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Available Points
                              </p>
                              <p className="font-medium">
                                {validatedRedemption.customer?.loyalty_points}{" "}
                                points
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                After Redemption
                              </p>
                              <p className="font-medium text-blue-600">
                                {(validatedRedemption.customer
                                  ?.loyalty_points || 0) +
                                  validatedRedemption.reward?.points_cost}{" "}
                                points
                              </p>
                            </div>
                            {validatedRedemption.tier && (
                              <div className="col-span-2">
                                <p className="text-sm text-muted-foreground">
                                  Tier
                                </p>
                                <p className="font-medium">
                                  {validatedRedemption.tier.name}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Reward Details */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <h4 className="font-medium mb-3 text-blue-800">
                            Reward Details
                          </h4>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-blue-700">Reward:</span>
                              <span className="font-medium text-blue-800">
                                {validatedRedemption.reward?.name || "N/A"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-blue-700">Cost:</span>
                              <span className="font-medium text-blue-800">
                                {validatedRedemption.reward?.points_cost} points
                              </span>
                            </div>
                            {validatedRedemption.reward?.description && (
                              <div className="text-sm text-blue-600 mt-2">
                                {validatedRedemption.reward.description}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Reference ID */}
                {validatedRedemption && (
                  <Card>
                    <CardContent className="p-4">
                      <FormField
                        control={redeemForm.control}
                        name="reference_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Reference ID (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="e.g., Order #1234, Receipt #..."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                  </Card>
                )}

                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading || !validatedRedemption}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {loading ? "Processing..." : "Confirm Redemption"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
