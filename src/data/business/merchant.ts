import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";
import { BadRequestError, NotFoundError } from "@/lib/errors";

export interface MerchantResponse {
  id: string;
  name: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
  created_by: string;
  updated_by: string;
}

export interface CreateMerchantRequest {
  name: string;
}

export interface UpdateMerchantRequest {
  name?: string;
  is_active?: boolean;
}

const path = `${BUSINESS_API_URL}/merchants`;

export const MerchantAPI = {
  async getAll(auth?: AuthProps): Promise<MerchantResponse[]> {
    const res = await authorizedFetch(path, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getById(id: string): Promise<MerchantResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching merchant with ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch merchant:", error);

      throw new NotFoundError();
    }
  },

  async create(data: CreateMerchantRequest): Promise<MerchantResponse> {
    try {
      const response = await authorizedFetch(path, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error creating merchant");
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to create merchant:", error);
      throw new BadRequestError();
    }
  },

  async update(
    id: string,
    data: UpdateMerchantRequest
  ): Promise<MerchantResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error updating merchant with ID ${id}`);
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
        throw new Error(`Error deleting merchant with ID ${id}`);
      }
    } catch (error) {
      console.error("Failed to delete merchant:", error);
      throw new BadRequestError();
    }
  },
};
