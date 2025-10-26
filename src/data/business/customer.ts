import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";
import { BadRequestError, NotFoundError } from "@/lib/errors";

export interface CustomerResponse {
  id: string;
  name: string;
  email: string;
  phone_number: string | null;
  total_earned_points: number | null;
  total_redeemed_points: number | null;
  tier_level: string;
  date_of_birth: Date | null;
  gender: string | null;
  is_verified: boolean;
  is_active: boolean;
  customer_group_id?: number | null;
  last_login_at: Date | null;
  merchant_id: string | null;
  created_at: Date | null;
  updated_at: Date | null;
  merchant_tier?: {
    tier_id: string;
    loyalty_points: number;
  } | null;
  dob: string | null;
}

export interface CustomerRequest {
  name?: string | null;
  email: string;
  phone_number?: string | null;
  password: string;
  gender?: string | null;
  dob?: string | null;
  customer_group_id?: number | null;
  merchant_tier?: {
    tier_id?: string | null;
    loyalty_points?: number | null;
  } | null;
}

export const url = `${BUSINESS_API_URL}/customers`;

export const CustomerAPI = {
  async getAll(auth?: AuthProps): Promise<CustomerResponse[]> {
    const res = await authorizedFetch(url, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getById(id: string): Promise<CustomerResponse> {
    try {
      const response = await authorizedFetch(`${url}/${id}`);
      if (!response.ok) {
        throw new Error(`Error fetching user with ID ${id}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Failed to fetch user:", error);

      throw new NotFoundError();
    }
  },

  async create(data: CustomerRequest): Promise<CustomerResponse> {
    try {
      const response = await authorizedFetch(url, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error creating user");
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to create user:", error);
      throw new BadRequestError();
    }
  },

  async update(
    id: string,
    data: Partial<CustomerRequest>
  ): Promise<CustomerResponse> {
    try {
      const response = await authorizedFetch(`${url}/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error updating customer with ID ${id}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to update customer:", error);
      throw new BadRequestError();
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const response = await authorizedFetch(`${url}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Error deleting customer with ID ${id}`);
      }
    } catch (error) {
      console.error("Failed to delete Customer:", error);
      throw new BadRequestError();
    }
  },
};
