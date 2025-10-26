import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";
import { BadRequestError, NotFoundError } from "@/lib/errors";

export interface RewardResponse {
  id: string;
  name: string;
  description?: string;
  points_required: number;
  stock_quantity: number;
  is_active: boolean;
  image_url?: string;
  category_id?: number;
  merchant_id: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateRewardRequest {
  name: string;
  description?: string;
  points_required: number;
  stock_quantity: number;
  image_url?: string;
  category_id?: number;
  merchant_id: string;
}

export interface UpdateRewardRequest {
  name?: string;
  description?: string;
  points_required?: number;
  stock_quantity?: number;
  image_url?: string;
  category_id?: number;
  merchant_id?: string;
}

export const path = `${BUSINESS_API_URL}/rewards`;

export const RewardAPI = {
  async getAll(auth?: AuthProps): Promise<RewardResponse[]> {
    const res = await authorizedFetch(path, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getById(id: string): Promise<RewardResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching reward with ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch reward:", error);

      throw new NotFoundError();
    }
  },

  async create(data: CreateRewardRequest): Promise<RewardResponse> {
    try {
      const response = await authorizedFetch(path, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error creating reward");
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to create reward:", error);
      throw new BadRequestError();
    }
  },

  async update(id: string, data: UpdateRewardRequest): Promise<RewardResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error updating reward with ID ${id}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to update merchant:", error);
      throw new BadRequestError();
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const response = await authorizedFetch(`${path}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Error deleting reward with ID ${id}`);
      }
    } catch (error) {
      console.error("Failed to delete reward:", error);
      throw new BadRequestError();
    }
  },
};
