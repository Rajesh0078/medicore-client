import React from "react";
import AuditLogsOverview from "@/components/Admin/AuditLogsOverview";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const AuditLogsPage = async () => {
  try {
    const response = await apiFetch(`${apiRoutes["get-audit-logs"]}?page=1&page_size=100`, {
      method: "GET",
    });

    return (
      <AuditLogsOverview
        logs={response?.data?.items || []}
        pagination={response?.data?.pagination || null}
      />
    );
  } catch (error) {
    return <AuditLogsOverview logs={[]} error={error?.message || "Unable to load audit logs."} />;
  }
};

export default AuditLogsPage;
