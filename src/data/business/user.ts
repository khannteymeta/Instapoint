import { BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";
import { BadRequestError, NotFoundError } from "@/lib/errors";

export interface UserResponse {
  id: string;
  username: string;
  name: string | null;
  email: string | null;
  phone_number: string | null;
  role: string;
  is_active: boolean;
  merchant_id: string | null;
  created_at: Date;
  updated_at: Date;
  created_by: string;
  updated_by: string;
  last_login_at: Date | null;
}

export interface UserRequest {
  merchant_id: string;
  name?: string | null;
  username: string;
  email: string;
  password: string;
  role: string;
}

export const url = `${BUSINESS_API_URL}/users`;

export const UserRequestAPI = {
  async getAll(auth?: AuthProps): Promise<UserResponse[]> {
    const res = await authorizedFetch(url, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getById(id: string): Promise<UserResponse> {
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

  async create(data: UserRequest): Promise<UserResponse> {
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

  async update(id: string, data: Partial<UserRequest>): Promise<UserResponse> {
    try {
      const response = await authorizedFetch(`${url}/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error updating user with ID ${id}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error("Failed to update user:", error);
      throw new BadRequestError();
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const response = await authorizedFetch(`${url}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Error deleting user with ID ${id}`);
      }
    } catch (error) {
      console.error("Failed to delete user:", error);
      throw new BadRequestError();
    }
  },
};
