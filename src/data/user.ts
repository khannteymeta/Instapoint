import { BO_API_URL, BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "./fetcher";
import { AuthProps } from "./types";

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
  merchant_id?: string;
  name?: string | null;
  username: string;
  email: string;
  password?: string;
  role: string;
  is_active?: boolean
}

export const UserAPI = {
  async getAll(auth?: AuthProps): Promise<UserResponse[]> {
    const url = auth?.is_bo
      ? `${BO_API_URL}/users`
      : `${BUSINESS_API_URL}/users`;
    const res = await authorizedFetch(url, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getById(id: string, auth?: AuthProps): Promise<UserResponse> {
    const url = auth?.is_bo
      ? `${BO_API_URL}/users`
      : `${BUSINESS_API_URL}/users`;
    const res = await authorizedFetch(`${url}/${id}`, {
      token: auth?.session_token,
    });
    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Failed to fetch user");
    }

    return await res.json();
  },

  async create(data: UserRequest, auth?: AuthProps): Promise<UserResponse> {
    const url = auth?.is_bo
      ? `${BO_API_URL}/users`
      : `${BUSINESS_API_URL}/users`;
    if (!auth?.is_bo) {
      delete data.merchant_id; // Ensure merchant_id is not sent for business users
    }
    const res = await authorizedFetch(url, {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Failed to create user");
    }

    return await res.json();
  },

  async update(
    id: string,
    data: Partial<UserRequest>,
    auth?: AuthProps
  ): Promise<UserResponse> {
    const url = auth?.is_bo
      ? `${BO_API_URL}/users`
      : `${BUSINESS_API_URL}/users`;
    if (!auth?.is_bo) {
      delete data.merchant_id; // Ensure merchant_id is not sent for business users
    }
    const res = await authorizedFetch(`${url}/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Failed to update user");
    }

    return await res.json();
  },

  async delete(id: string, auth?: AuthProps): Promise<void> {
    const url = auth?.is_bo
      ? `${BO_API_URL}/users`
      : `${BUSINESS_API_URL}/users`;
    const res = await authorizedFetch(`${url}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Failed to delete user");
    }
  },
};
