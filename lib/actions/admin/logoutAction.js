"use server";

import { cookies } from "next/headers";

export const logoutAction = async () => {
  const cookieStore = await cookies();

  // Expire the current root-scoped cookie and the legacy /admin-scoped cookie.
  // Cookie deletion must use the same path that was used when it was created.
  const expiredCookie = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(0),
    maxAge: 0,
  };

  cookieStore.set("ADMIN_TOKEN", "", {
    ...expiredCookie,
    path: "/",
  });

  cookieStore.set("ADMIN_TOKEN", "", {
    ...expiredCookie,
    path: "/admin",
  });

  return { success: true };
};
