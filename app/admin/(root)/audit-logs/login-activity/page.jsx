import React from "react";
import LoginActivityOverview from "@/components/Admin/LoginActivityOverview";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const LoginActivityPage = async () => {
  try {
    const response = await apiFetch(`${apiRoutes["get-login-activity"]}?page=1&page_size=100`, {
      method: "GET",
    });
    return (
      <LoginActivityOverview
        initialItems={response?.data?.items || []}
        pagination={response?.data?.pagination || null}
      />
    );
  } catch (error) {
    return <LoginActivityOverview initialItems={[]} error={error?.message || "Unable to load login activity."} />;
  }
};

export default LoginActivityPage;
