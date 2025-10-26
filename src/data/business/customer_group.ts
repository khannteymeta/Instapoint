import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";

// id: number;
// name: string;
// description?: string;
// is_active: boolean;

// parent?: CustomerGroupResponse | null;
// parent_id?: number;

// created_at: Date;
// updated_at: Date;
// merchant_id?: string;

export interface CustomerGroupResponse {
  id: string;
  name: string;
  description?: string;
  is_active: boolean;
  parent?: CustomerGroupResponse | null;
  parent_id?: number;

  created_at: string;
  updated_at: string;
  merchant_id?: string;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
  is_active?: boolean;
  parent_id?: number;
  customer_group_id?: number;
}

const path = `${BUSINESS_API_URL}/customer-groups`;

export const BSCustomerGroupAPI = {
  async getAll(auth?: AuthProps): Promise<CustomerGroupResponse[]> {
    // include parent group if includes.parent is true
    const includes = auth?.includes ? `?includes=${auth.includes}` : "";
    const res = await authorizedFetch(`${path}${includes}`, {
      token: auth?.session_token,
    });
    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }
    return await res.json();
  },

  async getById(id: string): Promise<CustomerGroupResponse> {
    try {
      const response = await authorizedFetch(`${path}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching customer group with ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch customer group:", error);
      throw new Error("Customer group not found");
    }
  },

  async create(data: CreateCategoryRequest): Promise<CustomerGroupResponse> {
    try {
      const response = await authorizedFetch(path, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create customer group");
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Failed to create customer group:", error);
      throw new Error("Failed to create customer group");
    }
  },

  async update(
    id: string,
    data: Partial<CustomerGroupResponse>
  ): Promise<CustomerGroupResponse> {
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
      console.error("Failed to cancel customer group:", error);
      throw new Error("Failed to cancel customer group");
    }
  },
};
