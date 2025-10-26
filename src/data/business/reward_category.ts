import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";

export interface CategoryResponse {
  id: string;
  name: string;
  description?: string;
  is_active: boolean;
  sort_order: number | null;
  created_at: Date;
  updated_at?: Date | null;
  merchant_id: string | null;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
  sort_order: number | null;
  merchant_id: string | null;
}

const path = `${BUSINESS_API_URL}/reward-category`;

export const BSCategoryAPI = {
  async getAll(auth?: AuthProps): Promise<CategoryResponse[]> {
    const res = await authorizedFetch(`${path}`, {
      token: auth?.session_token,
    });
    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }
    return await res.json();
  },

  async getById(id: string): Promise<CategoryResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching category with ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch category:", error);
      throw new Error("Category not found");
    }
  },

  async create(data: CreateCategoryRequest): Promise<CategoryResponse> {
    try {
      const response = await authorizedFetch(path, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create category");
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Failed to create redemption:", error);
      throw new Error("Failed to create redemption");
    }
  },

  async update(
    id: string,
    data: Partial<CategoryResponse>
  ): Promise<CategoryResponse> {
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
      console.error("Failed to update category:", error);
      throw new Error("Failed to update category");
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
