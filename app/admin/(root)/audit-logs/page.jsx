import React, { Suspense } from "react";
import { connection } from "next/server";
import AuditLogsOverview from "@/components/Admin/AuditLogsOverview";
import AuditLogsOverviewSkeleton from "@/components/Admin/AuditLogsOverviewSkeleton";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

export default function AuditLogsPage() {
  return (
    <Suspense fallback={<AuditLogsOverviewSkeleton />}>
      <AuditLogsContent />
    </Suspense>
  );
}

async function AuditLogsContent() {
  await connection();
  const response = await apiFetch(`${apiRoutes["get-audit-logs"]}?page=1&page_size=100`, {
    method: "GET",
  });

  return (
    <AuditLogsOverview
      logs={response?.data?.items || []}
      pagination={response?.data?.pagination || null}
    />
  );
}
