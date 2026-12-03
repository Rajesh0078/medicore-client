"use server";

import { cookies } from "next/headers";

export const loginAction = async (data) => {
  try {
    const response = await fetch(`${process.env.NEXT_API_URL}/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      cache: "no-store",
    });

    const result = await response.json();
    if (result.success) {
      const jwtToken = result.data.access_token;
      const cookieStore = await cookies();

      cookieStore.set("ADMIN_TOKEN", jwtToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/admin",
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
