import React, { Suspense } from "react";
import AuditLogsOverview from "@/components/Admin/AuditLogsOverview";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const page = () => {
  return (
    <Suspense fallback={<div>Loading..</div>}>
      <AuditLogsPage />
    </Suspense>
  )
}

export default page


const AuditLogsPage = async () => {
  const response = await apiFetch(`${apiRoutes["get-audit-logs"]}?page=1&page_size=100`, {
    method: "GET",
  });
  return (
    <AuditLogsOverview
      logs={response?.data?.items || []}
      pagination={response?.data?.pagination || null}
    />
  );
};

