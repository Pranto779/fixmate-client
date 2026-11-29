"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { dashboardPathFor } from "@/lib/roles";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/sign-in");
      return;
    }

    if (session.user.role !== "admin") {
      router.replace(dashboardPathFor(session.user.role));
    }
  }, [isPending, session, router]);

  if (isPending) return null;

  if (!session?.user || session.user.role !== "admin") {
    return null;
  }

  return <>{children}</>;
};

export default AdminLayout;