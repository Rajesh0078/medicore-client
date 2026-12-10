"use server";

import { cookies } from "next/headers";
import { headers as nextHeaders } from "next/headers";

export const tenantLoginAction = async (data) => {
  try {
    const incomingHeaders = await nextHeaders();
    const host = incomingHeaders.get("host");
    const hostname = host?.split(":")[0];

    const subdomain = hostname?.split(".")[0];

    const forwardedHeaders = {
      "Content-Type": "application/json",
    };

    const headersToForward = [
      "user-agent",
      "sec-ch-ua",
      "sec-ch-ua-mobile",
      "sec-ch-ua-platform",
      "x-forwarded-for",
      "cf-connecting-ip",
    ];

    for (const key of headersToForward) {
      const value = incomingHeaders.get(key);
      if (value) {
        forwardedHeaders[key] = value;
      }
    }

    forwardedHeaders["X-Real-Ip-address"] = data.ip;

    const response = await fetch(
      `${process.env.NEXT_API_URL}/v1/auth/login/${subdomain}`,
      {
        method: "POST",
        headers: forwardedHeaders,
        body: JSON.stringify(data),
        cache: "no-store",
      },
    );

    const result = await response.json();
    if (result.success) {
      const jwtToken = result.data.access_token;
      const cookieStore = await cookies();

      cookieStore.set("TENANT_TOKEN", jwtToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
    }
    return result;
  } catch (error) {
    console.error("Login error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
};
