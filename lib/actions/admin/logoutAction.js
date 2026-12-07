"use server";

import { cookies } from "next/headers";

export const logoutAction = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("ADMIN_TOKEN")?.value;

  try {
    if (!token) {
      return { success: true };
    }

    const response = await fetch(
      `${process.env.NEXT_API_URL}/v1/auth/logout`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    return {
      success: response.ok,
      message: response.ok ? "Logout successful." : "Local session cleared; server logout could not be confirmed.",
    };
  } catch (error) {
    console.error("Logout request failed:", error);
    return {
      success: false,
      message: "Local session cleared; server logout could not be confirmed.",
    };
  } finally {
    cookieStore.delete("ADMIN_TOKEN");
  }
};
