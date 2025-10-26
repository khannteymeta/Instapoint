import { BO_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";
import { BadRequestError, NotFoundError } from "@/lib/errors";

export const url = `${BO_API_URL}/merchants`;

export interface MerchantResponse {
    id: string;
    name: string;
    logo?: string | null;
    description?: string | null;
    is_active: boolean;
    created_at: Date;
    updated_at?: Date | null;
    created_by: string;
    updated_by?: string | null;
}

export interface MerchantRequest {
  name: string;
  is_active: boolean;
  description?: string | null;
}

export interface CreateMerchantRequest {
    name: string;
    is_active: boolean;
    logo?: string | null;
    description?: string | null;
}

export const MerchantAPI = {
  async getAll(auth?: AuthProps): Promise<MerchantResponse[]> {
    const res = await authorizedFetch(url, {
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
      const response = await authorizedFetch(`${url}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching merchant with ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch merchant:", error);

      throw new NotFoundError();
    }
  },

  async create(data: MerchantRequest): Promise<MerchantResponse> {
    try {
      const response = await authorizedFetch(url, {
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
    data: Partial<MerchantRequest>
  ): Promise<MerchantResponse> {
    try {
      const response = await authorizedFetch(`${url}/${id}`, {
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
      const response = await authorizedFetch(`${url}/${id}`, {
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


