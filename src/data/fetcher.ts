// import { getCookie } from "cookies-next";

// const getSessionTokenFromCookie = async (): Promise<string | null> => {
//   const sessionToken = await getCookie("session_token");
//   return sessionToken ? (sessionToken as string) : null;
// };

export async function authorizedFetch(
  url: string,
  options?: RequestInit & {
    token?: string;
  }
): Promise<Response> {
  // const sessionToken = options?.token || (await getSessionTokenFromCookie());

  // const headers = {
  //   Authorization: sessionToken ? `Session-Token ${sessionToken}` : undefined,
  //   "Content-Type": "application/json",
  //   ...options?.headers,
  // };

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  // console.log(`Fetching response: ${response}`);

  // Error handling tanstack query
  if (response.status >= 400) {
    const body = await response.json();
    const firstError =
      typeof body?.errors?.at(0) === "string" ? body?.errors?.at(0) : undefined;

    throw new Error(firstError ?? body?.message ?? "Failed to fetch data");
  }

  return response;
}

export interface FetcherResponse<T> {
  data: T | null;
  error?: string;
}

export async function fetcherWithResponse<T>(
  url: string,
  options?: RequestInit
): Promise<FetcherResponse<T>> {
  try {
    const response = await authorizedFetch(url, options);
    if (!response.ok) {
      const res = await response.json();
      const error = res?.message || res?.error || "Failed to fetch data";
      return { data: null, error };
    }

    if (response.status === 204) {
      return { data: null };
    }

    // check the content type, if it's not application/json, return the response
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      return { data: (await response.text()) as unknown as T };
    }

    const data = (await response.json()) as T;
    return { data };
  } catch (_) {
    return { data: null, error: "Something went wrong." };
  }
}
