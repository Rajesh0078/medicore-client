import React, { Suspense } from "react";
import { connection } from "next/server";
import LoginActivityOverview from "@/components/Admin/LoginActivityOverview";
import LoginActivityOverviewSkeleton from "@/components/Admin/LoginActivityOverviewSkeleton";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

export default function LoginActivityPage() {
  return <Suspense fallback={<LoginActivityOverviewSkeleton />}><LoginActivityContent /></Suspense>;
}

async function LoginActivityContent() {
  await connection();
  try {
    const response = await apiFetch(`${apiRoutes["get-login-activity"]}?page=1&page_size=100`, { method: "GET" });
    return <LoginActivityOverview initialItems={response?.data?.items || []} pagination={response?.data?.pagination || null} />;
  } catch (error) {
    return <LoginActivityOverview initialItems={[]} error={error?.message || "Unable to load login activity."} />;
  }
}
