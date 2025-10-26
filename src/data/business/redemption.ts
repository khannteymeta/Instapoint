import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";

export interface RedemptionResponse {
  id: string;
  redemp_name?: string;
  customer_id: string;
  reward_id: number;
  points_used: number;
  code: string;
  status: string;
  redeemed_at: Date;
  expired_at: Date;
  created_at: Date;
  created_by: string;
  updated_at?: Date | null;
  updated_by?: string | null;
  merchant_id: string;
  // Related data
  customer?: {
    id: string;
    name: string | null;
    email?: string | null;
    loyalty_points?: number;
    total_earned_points?: number;
    total_redeemed_points?: number;
    CustomerMerchantTier?: Array<{
      Tier: {
        id: number;
        name: string;
      };
    }>;
  } | null;
  reward?: {
    id: number;
    name: string;
    points_cost: number;
    description?: string;
  } | null;
  tier?: {
    id: number;
    name: string;
  } | null;
}

export interface CreateRedemptionRequest {
  reward_id: number;
  customer_id: string;
}

const path = `${BUSINESS_API_URL}/redemptions`;

export const RedemptionAPI = {
  async getAll(auth?: AuthProps): Promise<RedemptionResponse[]> {
    const res = await authorizedFetch(`${path}`, {
      token: auth?.session_token,
    });
    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }
    return await res.json();
  },

  async getById(id: string): Promise<RedemptionResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching redemption with ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch redemption:", error);
      throw new Error("Redemption not found");
    }
  },

  async getByCode(code: string, auth?: AuthProps): Promise<RedemptionResponse> {
    try {
      const response = await authorizedFetch(`${path}/code/${code}`, {
        token: auth?.session_token,
      });
      if (!response.ok) {
        const errorRes = await response.json();
        throw new Error(
          errorRes.message || `Error fetching redemption with code ${code}`
        );
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch redemption by code:", error);
      throw error;
    }
  },

  async create(data: CreateRedemptionRequest): Promise<RedemptionResponse> {
    try {
      const response = await authorizedFetch(path, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorRes = await response.json();
        throw new Error(errorRes.message);
      }

      return await response.json();
    } catch (error) {
      console.error("Failed to create redemption:", error);
      throw new Error("Failed to create redemption");
    }
  },

  async update(
    id: string,
    data: Partial<RedemptionResponse>
  ): Promise<RedemptionResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorRes = await response.json();
        throw new Error(errorRes.message);
      }
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Failed to update redemption:", error);
      throw new Error("Failed to update redemption");
    }
  },

  async cancel(id: string): Promise<void> {
    try {
      const response = await authorizedFetch(`${path}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorRes = await response.json();
        throw new Error(errorRes.message);
      }
    } catch (error) {
      console.error("Failed to cancel redemption:", error);
      throw new Error("Failed to cancel redemption");
    }
  },
};
