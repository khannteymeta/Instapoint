import { BO_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";

export const url = `${BO_API_URL}/dashboard`;

// export const DashboardAPI = {
//   async getAnalytics(auth?: AuthProps): Promise<DashboardResponse> {
//     const res = await authorizedFetch("/api/analytics", {
//       // mock data url
//       token: auth?.session_token,
//     });

//     if (!res.ok) {
//       const errorRes = await res.json();
//       throw new Error(errorRes.message);
//     }

//     return await res.json();
//   },
// };

export interface DashboardResponse {
  merchants: {
    total: number;
    this_month: number;
    last_month: number;
    active: number;
  };
  users: {
    total: number;
    this_month: number;
    last_month: number;
    active: number;
  };

  timeseries: {
    date: Date;
    merchants: number;
    users: number;
  }[];

  recent: {
    merchants: {
      id: string;
      name: string;
      created_at: Date;
      logo?: string;
    }[];
    users: {
      id: string;
      name: string;
      created_at: Date;
      email?: string;
      image?: string;
    }[];
  };
}

export const DashboardAPI = {
  async getAnalytics(auth?: AuthProps): Promise<DashboardResponse> {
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

  async getMerchantReport(auth?: AuthProps): Promise<DashboardResponse> {
    const res = await authorizedFetch(`${url}/merchant-reports`, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },
};  
