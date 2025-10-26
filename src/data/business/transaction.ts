import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";
import { BadRequestError, NotFoundError } from "@/lib/errors";

export enum TransactionType {
  EARN = "EARN",
  REDEEM = "REDEEM",
}

export enum TransactionStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  CANCELLED = "CANCELLED",
}

export enum RedemptionStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export interface CreateTransactionRequest {
  amount: number;
  reference_id?: string; // Optional reference ID for the transaction
  req_id: string; // Unique request ID
  type: TransactionType;
  customer_id: string;
  details?: Record<string, string>;
}

export interface RedeemTransactionRequest {
  reference_id?: string;
  redemption_code?: string;
  req_id: string;
}

export interface TransactionResponse {
  id: string;
  type: TransactionType;
  amount: number;
  points: number;
  description: string | null;
  reference_id: string | null;
  status: TransactionStatus;
  customer_id: string;
  merchant_id: string;
  created_at: Date;
  updated_at: Date | null;
  created_by: string;
  updated_by: string | null;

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
        rate?: number;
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
    rate?: number;
  } | null;
  merchant?: {
    id: string;
    name: string;
  };
}

export const url = `${BUSINESS_API_URL}/transactions`;

export const TransactionAPI = {
  async getAll(auth?: AuthProps): Promise<TransactionResponse[]> {
    const res = await authorizedFetch(url, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    const data = await res.json();
    return data;
  },

  async getById(id: string, auth?: AuthProps): Promise<TransactionResponse> {
    const res = await authorizedFetch(`${url}/${id}`, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      if (res.status === 404) {
        throw new NotFoundError(errorRes.message);
      }
      throw new Error(errorRes.message);
    }

    const data = await res.json();
    return data;
  },

  async create(
    request: CreateTransactionRequest,
    auth?: AuthProps
  ): Promise<TransactionResponse> {
    const res = await authorizedFetch(`${url}/earn`, {
      method: "POST",
      body: JSON.stringify(request),
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      if (res.status === 400) {
        throw new BadRequestError(errorRes.message);
      }
      throw new Error(errorRes.message);
    }

    const data = await res.json();
    return data;
  },

  async redeem(
    request: RedeemTransactionRequest,
    auth?: AuthProps
  ): Promise<TransactionResponse> {
    const res = await authorizedFetch(`${url}/redeem`, {
      method: "POST",
      body: JSON.stringify(request),
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      if (res.status === 400) {
        throw new BadRequestError(errorRes.message);
      }
      throw new Error(errorRes.message);
    }

    const data = await res.json();
    return data;
  },

  async update(
    id: string,
    request: Partial<CreateTransactionRequest>,
    auth?: AuthProps
  ): Promise<TransactionResponse> {
    const res = await authorizedFetch(`${url}/${id}`, {
      method: "PUT",
      body: JSON.stringify(request),
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      if (res.status === 400) {
        throw new BadRequestError(errorRes.message);
      }
      throw new Error(errorRes.message);
    }

    const data = await res.json();
    return data;
  },

  async delete(id: string, auth?: AuthProps): Promise<void> {
    const res = await authorizedFetch(`${url}/${id}`, {
      method: "DELETE",
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      if (res.status === 404) {
        throw new NotFoundError(errorRes.message);
      }
      throw new Error(errorRes.message);
    }
  },

  // revoke a transaction (like when cancel, it will revoke the points too)
  async revoke(id: string, auth?: AuthProps): Promise<TransactionResponse> {
    const res = await authorizedFetch(`${url}/${id}/revoke`, {
      method: "POST",
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      if (res.status === 404) {
        throw new NotFoundError(errorRes.message);
      }
      if (res.status === 400) {
        throw new BadRequestError(errorRes.message);
      }
      throw new Error(errorRes.message);
    }

    const data = await res.json();
    return data;
  },
};
