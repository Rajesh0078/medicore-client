import React, { Suspense } from "react";
import { connection } from "next/server";
import ScopedLogsOverview from "@/components/Admin/ScopedLogsOverview";
import SystemEventsSkeleton from "@/components/Admin/SystemEventsSkeleton";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

export default function SystemEventsPage() {
  return <Suspense fallback={<SystemEventsSkeleton />}><SystemEventsContent /></Suspense>;
}

async function SystemEventsContent() {
  await connection();
  try {
    const response = await apiFetch(`${apiRoutes["get-audit-logs"]}?page=1&page_size=100`, { method: "GET" });
    return <ScopedLogsOverview variant="system" logs={response?.data?.items || []} pagination={response?.data?.pagination || null} />;
  } catch (error) {
    return <ScopedLogsOverview variant="system" error={error?.message || "Unable to load system events."} />;
  }
}
