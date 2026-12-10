import React, { Suspense } from "react";
import { connection } from "next/server";
import ScopedLogsOverview from "@/components/Admin/ScopedLogsOverview";
import AccessLogsSkeleton from "@/components/Admin/AccessLogsSkeleton";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

export default function AccessLogsPage() {
  return <Suspense fallback={<AccessLogsSkeleton />}><AccessLogsContent /></Suspense>;
}

async function AccessLogsContent() {
  await connection();
  try {
    const response = await apiFetch(`${apiRoutes["get-audit-logs"]}?page=1&page_size=100`, { method: "GET" });
    return <ScopedLogsOverview variant="access" logs={response?.data?.items || []} pagination={response?.data?.pagination || null} />;
  } catch (error) {
    return <ScopedLogsOverview variant="access" error={error?.message || "Unable to load access logs."} />;
  }
}
