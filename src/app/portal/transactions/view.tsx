"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Calendar, TrendingUp, TrendingDown } from "lucide-react";

import { QueryKeys } from "@/data/query_keys";
import { useQuery } from "@tanstack/react-query";
import { useAppContext } from "@/contexts/AppContext";
import {
  TransactionAPI,
  TransactionResponse,
} from "@/data/business/transaction";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import TransactionForm from "./transaction-form";
import { TransactionDetails } from "./transaction-details";

export default function View() {
  const { setTitle } = useAppContext();

  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState<"EARN" | "REDEEM">("EARN");
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionResponse | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const query = useQuery({
    queryKey: [QueryKeys.bs.transactions],
    queryFn: () => TransactionAPI.getAll(),
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Transactions");
    }
  }, []);

  const handleNewTransaction = (type: "EARN" | "REDEEM") => {
    setFormType(type);
    setShowForm(true);
  };

  const handleViewTransaction = (transaction: TransactionResponse) => {
    setSelectedTransaction(transaction);
    setShowDetails(true);
  };

  // Calculate summary statistics
  const stats = query.data?.reduce(
    (acc, transaction) => {
      if (transaction.type === "EARN" && transaction.status === "COMPLETED") {
        acc.totalEarned += transaction.points;
        acc.earnTransactions += 1;
      } else if (
        transaction.type === "REDEEM" &&
        transaction.status === "COMPLETED"
      ) {
        acc.totalRedeemed += transaction.points;
        acc.redeemTransactions += 1;
      }
      return acc;
    },
    {
      totalEarned: 0,
      totalRedeemed: 0,
      earnTransactions: 0,
      redeemTransactions: 0,
    }
  ) || {
    totalEarned: 0,
    totalRedeemed: 0,
    earnTransactions: 0,
    redeemTransactions: 0,
  };

  return (
    <>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-foreground">
              Transactions
            </h1>
            <p className="text-muted-foreground mt-1">
              Track all point earning and redemption activities
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleNewTransaction("EARN")}>
                <TrendingUp className="h-4 w-4 mr-2" />
                Earn Points
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleNewTransaction("REDEEM")}>
                <TrendingDown className="h-4 w-4 mr-2" />
                Redeem Points
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Earned
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats.totalEarned}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.earnTransactions} transactions
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Redeemed
              </CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {stats.totalRedeemed}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.redeemTransactions} transactions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Transactions
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {query.data?.length || 0}
              </div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
        </div>

        {/* Data Table */}
        <DataTable
          data={query.data || []}
          loading={query.isFetching}
          columns={columns}
          onNewEarn={() => handleNewTransaction("EARN")}
          onNewRedeem={() => handleNewTransaction("REDEEM")}
          meta={{ onView: handleViewTransaction }}
        />
      </div>

      {/* Transaction Form */}
      <TransactionForm
        showForm={showForm}
        setShowForm={setShowForm}
        row={null}
        type={formType}
        onSuccess={() => {
          query.refetch();
        }}
      />

      {/* Transaction Details */}
      <TransactionDetails
        transaction={selectedTransaction}
        open={showDetails}
        onOpenChange={setShowDetails}
      />
    </>
  );
}
