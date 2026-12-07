"use server";

import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import { revalidatePath } from "next/cache";

const getActionErrorMessage = (error) => {
  const detail = error?.data?.detail ?? error?.data?.message ?? error?.message;

  if (Array.isArray(detail)) {
    return detail
      .map((item) => item?.msg || item?.message || String(item))
      .join(", ");
  }

  if (typeof detail === "string" && detail.trim()) {
    return detail;
  }

  return "Unable to create the organization. Please try again.";
};

const createOrganizationAction = async (data) => {
  try {
    const response = await apiFetch(apiRoutes["create-organization"], {
      method: "POST",
      body: JSON.stringify(data),
    });
    revalidatePath("/admin/organizations/", "page");
    return response;
  } catch (error) {
    console.error("Create organization action failed:", error);

    return {
      success: false,
      message: getActionErrorMessage(error),
      status: error?.status ?? 500,
    };
  }
};

export { createOrganizationAction };

const updateOrganizationAction = async (code, data) => {
  try {
    const response = await apiFetch(apiRoutes["update-organization"](code), { method: "PATCH", body: JSON.stringify(data) });
    revalidatePath("/admin/organizations/" + encodeURIComponent(code), "page");
    revalidatePath("/admin/organizations", "page");
    return { success: true, data: response?.data ?? response };
  } catch (error) {
    console.error("Update organization action failed:", error);
    return { success: false, message: getActionErrorMessage(error), status: error?.status ?? 500 };
  }
};
export { updateOrganizationAction };
