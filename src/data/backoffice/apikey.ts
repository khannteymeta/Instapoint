import { BO_API_URL } from "@/app.config";
import { authorizedFetch } from "../fetcher";
import { AuthProps } from "../types";

export interface ApiKeyResponse {
  id: string;
  name: string;
  token: string;
  scopes: string;
  expires_at: Date | null;
  enabled: boolean;
  private: boolean;
  created_at: Date;
  updated_at: Date;
  last_used_at: Date | null;
  properties: Record<string, string> | null;
  merchant_id: string | null;
}

export interface ApiKeyRequest {
  name: string;
  scopes: string;
  merchant_id: string;
}

export const url = `${BO_API_URL}/apikeys`;

export const ApiKeyAPI = {
  async getAll(auth?: AuthProps): Promise<ApiKeyResponse[]> {
    const _url = `${url}?merchant_id=${auth?.merchant_id || ""}`;
    const res = await authorizedFetch(_url, {
      token: auth?.session_token,
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message);
    }

    return await res.json();
  },

  async getById(id: string): Promise<ApiKeyResponse> {
    const res = await authorizedFetch(`${url}/${id}`);
    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Unknown error");
    }

    return await res.json();
  },

  async create(data: ApiKeyRequest): Promise<ApiKeyResponse> {
    const res = await authorizedFetch(url, {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Unknown error");
    }

    return await res.json();
  },

  async update(
    id: string,
    data: Partial<ApiKeyRequest>
  ): Promise<ApiKeyResponse> {
    const res = await authorizedFetch(`${url}/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Unknown error");
    }

    return await res.json();
  },
  async delete(id: string): Promise<void> {
    const res = await authorizedFetch(`${url}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const errorRes = await res.json();
      throw new Error(errorRes.message || "Unknown error");
    }
  },
};
