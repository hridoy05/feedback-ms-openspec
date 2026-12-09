import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth/session";

export const instant = false;

export default async function AdminProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  return <>{children}</>;
}
