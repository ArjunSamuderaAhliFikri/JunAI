import type { UserRole } from "@/types";

export const getUserRoleFromName = (name?: string | null): UserRole => {
  const normalizedName = name?.trim().toLowerCase().replace(/\s+/g, " ") ?? "";

  if (normalizedName.includes("super admin")) return "Super Admin";
  if (normalizedName.includes("admin / project manager")) {
    return "Admin / Project Manager";
  }
  if (normalizedName === "project manager") return "Project Manager";
  if (normalizedName === "admin") return "Admin";
  if (normalizedName.includes("employee")) return "Employee";
  if (normalizedName.includes("super guest")) return "Super Guest";
  return "Guest";
};

export const canManageWorkspace = (role: UserRole): boolean =>
  role === "Super Admin" ||
  role === "Admin" ||
  role === "Project Manager" ||
  role === "Admin / Project Manager";
