"use server";

import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import { revalidatePath } from "next/cache";

const getErrorMessage = (error, fallback = "Unable to update the role. Please try again.") => {
  const detail = error?.data?.detail ?? error?.data?.message ?? error?.message;
  if (Array.isArray(detail)) return detail.map((item) => item?.msg || item?.message || String(item)).join(", ");
  return typeof detail === "string" && detail.trim() ? detail : "Unable to update the role. Please try again.";
};

export async function createRoleAction(payload) {
  try {
    const response = await apiFetch(apiRoutes["create-role"], {
      method: "POST",
      body: JSON.stringify(payload),
    });
    revalidatePath("/admin/roles-permissions");
    return { success: true, data: response?.data, message: response?.message || "Role created successfully." };
  } catch (error) {
    console.error("Create role action failed:", error);
    return { success: false, message: getErrorMessage(error, "Unable to create the role. Please try again."), status: error?.status ?? 500 };
  }
}

export async function updateRoleAction(payload) {
  try {
    const response = await apiFetch(apiRoutes["update-role"], {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    revalidatePath("/admin/roles-permissions");
    revalidatePath("/admin/roles-permissions/edit/[id]", "page");
    return { success: true, data: response?.data, message: response?.message || "Role updated successfully." };
  } catch (error) {
    console.error("Update role action failed:", error);
    return { success: false, message: getErrorMessage(error), status: error?.status ?? 500 };
  }
}
