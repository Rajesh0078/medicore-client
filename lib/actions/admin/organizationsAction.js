"use server";

import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const createOrganizationAction = async (data) => {
  try {
    const response = await apiFetch(apiRoutes["create-organization"], {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response;
  } catch (error) {}
};

export { createOrganizationAction };
