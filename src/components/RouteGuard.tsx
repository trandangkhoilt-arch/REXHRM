"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";

const ROUTE_PERMISSIONS: { prefix: string; roles: string[] }[] = [
  { prefix: "/settings", roles: ["SUPER_ADMIN"] },
  { prefix: "/fraud-detection", roles: ["SUPER_ADMIN", "HR_ADMIN", "MANAGER", "AUDITOR"] },
  { prefix: "/employees", roles: ["SUPER_ADMIN", "HR_ADMIN", "MANAGER", "PAYROLL"] },
  { prefix: "/departments", roles: ["SUPER_ADMIN", "HR_ADMIN", "MANAGER", "PAYROLL"] },
  { prefix: "/kiosk", roles: ["SUPER_ADMIN", "HR_ADMIN", "MANAGER"] },
  { prefix: "/reports", roles: ["SUPER_ADMIN", "HR_ADMIN", "MANAGER", "PAYROLL", "AUDITOR"] },
];

export function RouteGuard({
  role,
  children,
}: {
  role: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const matched = ROUTE_PERMISSIONS.find((r) => pathname?.startsWith(r.prefix));
  const isAllowed = !matched || matched.roles.includes(role);

  useEffect(() => {
    if (!isAllowed) {
      const timer = setTimeout(() => router.replace("/"), 1500);
      return () => clearTimeout(timer);
    }
  }, [isAllowed, router]);

  if (!isAllowed) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-bold text-slate-800">Không có quyền truy cập</h2>
        <p className="text-xs text-slate-500 mt-1 max-w-sm">
          Tài khoản của bạn không được cấp quyền truy cập khu vực này. Đang chuyển về Tổng quan...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
