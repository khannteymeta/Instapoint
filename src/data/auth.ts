import { BO_API_URL, BUSINESS_API_URL } from "@/app.config";
import { authorizedFetch } from "./fetcher"

export interface SessionResponse {
    user: {
        id: string;
        username: string;
        name: string;
        email: string | null;
        role: string;
        phone_number: string | null;
        last_login_at: string | null;
        created_at: string;
        last_change_password_at: string | null;
        image: string | null;
    };
    upload: {
        url: string;
        hash: string;
        bucket_id: string;
    };
    last_used_at: string | null;
    created_at: string;
}

export const AuthAPI = {
    async me(args: {
        bo: boolean
    }): Promise<SessionResponse> {
        const url = args.bo ? `${BO_API_URL}/auth/me` : `${BUSINESS_API_URL}/auth/me`
        const response = await authorizedFetch(url)
        const res = await response.json()
        if (!response.ok) {
            throw new Error(res?.message || 'Something went wrong')
        }

        const result = res as SessionResponse
        return result
    },
}