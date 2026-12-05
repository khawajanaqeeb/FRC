import { NextRequest } from "next/server";

export function getExpectedAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "frc-admin-2026";
}

export function isAdminAuthorized(request: NextRequest): boolean {
  const provided = request.headers.get("x-admin-password")?.trim() || "";
  return provided.length > 0 && provided === getExpectedAdminPassword();
}
