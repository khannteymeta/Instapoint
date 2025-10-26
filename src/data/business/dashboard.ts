import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";

export const url = `${BUSINESS_API_URL}/dashboard`;

export interface BusinessDashboardResponse {
  customers: {
    total: number;
    this_month: number;
    last_month: number;
    active: number;
  };
  rewards: {
    total: number;
    this_month: number;
    last_month: number;
    redeemed: number;
  };
  points: {
    total_issued: number;
    total_redeemed: number;
    balance: number;
  };
  transactions: {
    total: number;
    this_month: number;
    last_month: number;
    total_value: number;
  };

  timeseries: {
    date: Date;
    customers: number;
    transactions: number;
    points_issued: number;
    points_redeemed: number;
  }[];

  recent: {
    customers: {
      id: string;
      name: string;
      email: string;
      created_at: Date;
      loyalty_points?: number;
    }[];
    transactions: {
      id: string;
      customer_name: string;
      type: "earn" | "redeem";
      points: number;
      created_at: Date;
    }[];
  };
}

// export interface DateRangeFilter {
//   start_date?: string;
//   end_date?: string;
//   period?: "7d" | "30d" | "90d";
// }

export const BusinessDashboardAPI = {
  async getStats(auth?: AuthProps): Promise<BusinessDashboardResponse> {
    const res = await authorizedFetch(`${url}/stats`, {
      token: auth?.session_token,
    });

    console.log("Analytics response:", res);

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getUserReports(auth?: AuthProps): Promise<BusinessDashboardResponse> {
    const res = await authorizedFetch(`${url}/user-reports`, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getMerchantReports(
    auth?: AuthProps
  ): Promise<BusinessDashboardResponse> {
    const res = await authorizedFetch(`${url}/merchant-reports`, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getCustomerReports(
    auth?: AuthProps
  ): Promise<BusinessDashboardResponse> {
    const res = await authorizedFetch(`${url}/customer-reports`, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },
};
