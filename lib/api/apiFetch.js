import "server-only";

import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";

const API_URL = process.env.NEXT_API_URL;

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export const apiFetch = async (endpoint, options = {}) => {
  try {
    if (!API_URL) {
      throw new Error("NEXT_API_URL is not configured");
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("ADMIN_TOKEN")?.value;

    const { headers: customHeaders, ...fetchOptions } = options;
    const headers = new Headers(customHeaders);

    if (token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    if (
      fetchOptions.body &&
      !(fetchOptions.body instanceof FormData) &&
      !headers.has("Content-Type")
    ) {
      headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_URL}/v1${endpoint}`, {
      ...fetchOptions,
      headers,
      cache: "no-store",
    });

    if (response.status === 403) {
      redirect("/admin/403");
    }

    if (response.status === 401) {
      redirect("/admin/login");
    }
    const contentType = response.headers.get("content-type");

    const result = contentType?.includes("application/json")
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      throw new ApiError(
        result?.detail || result?.message || "API request failed",
        response.status,
        result,
      );
    }

    return result;
  } catch (error) {
    // Rethrow Next.js redirects and other framework control-flow errors.
    unstable_rethrow(error);

    console.error("API Error:", error);
    throw error;
  }
};
