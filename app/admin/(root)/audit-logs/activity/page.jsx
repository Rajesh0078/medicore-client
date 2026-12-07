import React from "react";
import ScopedLogsOverview from "@/components/Admin/ScopedLogsOverview";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

export default async function ActivityLogsPage() {
  try {
    const response = await apiFetch(`${apiRoutes["get-audit-logs"]}?page=1&page_size=100`, { method: "GET" });
    return <ScopedLogsOverview variant="activity" logs={response?.data?.items || []} pagination={response?.data?.pagination || null} />;
  } catch (error) {
    return <ScopedLogsOverview variant="activity" error={error?.message || "Unable to load activity logs."} />;
  }
}
