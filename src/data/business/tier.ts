import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";
import { BadRequestError, NotFoundError } from "@/lib/errors";

export interface TierResponse {
  id: string;
  name: string;
  is_active: boolean;
  description?: string;
  min_points: number;
  max_points: number;
  rate: number;
  upgrade_tier_id?: number | null;
  created_at: Date;
  updated_at: Date;
  created_by: string;
  updated_by?: string | null;
}

export interface CreateTierRequest {
  name: string;
  description?: string;
  min_points: number;
  max_points: number;
  rate: number;
  is_active: boolean;
  upgrade_tier_id?: number | null;
}

export interface UpdateTierRequest {
  name?: string;
  description?: string;
  min_points?: number;
  max_points?: number;
  rate?: number;
  is_active?: boolean;
  upgrade_tier_id?: number | null;
}

export const path = `${BUSINESS_API_URL}/tiers`;

export const TierAPI = {
  async getAll(auth?: AuthProps): Promise<TierResponse[]> {
    const res = await authorizedFetch(path, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getById(id: string): Promise<TierResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching tier with ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch tier:", error);

      throw new NotFoundError();
    }
  },

  async create(data: CreateTierRequest): Promise<TierResponse> {
    try {
      const response = await authorizedFetch(path, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error creating tier");
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to create tier:", error);
      throw new BadRequestError();
    }
  },

  async update(id: string, data: UpdateTierRequest): Promise<TierResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error updating tier with ID ${id}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to update tier:", error);
      throw new BadRequestError();
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const response = await authorizedFetch(`${path}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Error deleting tier with ID ${id}`);
      }
    } catch (error) {
      console.error("Failed to delete tier:", error);
      throw new BadRequestError();
    }
  },
};
