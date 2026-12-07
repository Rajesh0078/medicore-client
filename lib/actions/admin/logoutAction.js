"use server";

import { cookies } from "next/headers";

export const logoutAction = async () => {
  const cookieStore = await cookies();
  const expiredCookie = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(0),
    maxAge: 0,
  };

  // Clear both cookie paths used by current and older MediCore deployments.
  cookieStore.set("ADMIN_TOKEN", "", { ...expiredCookie, path: "/" });
  cookieStore.set("ADMIN_TOKEN", "", { ...expiredCookie, path: "/admin" });

  return { success: true };
};
