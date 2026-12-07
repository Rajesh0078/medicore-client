"use server";

import { cookies } from "next/headers";

export const logoutAction = async () => {
  const cookieStore = await cookies();

  // The login action scopes ADMIN_TOKEN to /admin.
  cookieStore.set("ADMIN_TOKEN", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 0,
  });

  // Clear a root-scoped cookie too, if one exists from an older deployment.
  cookieStore.set("ADMIN_TOKEN", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return { success: true };
};
