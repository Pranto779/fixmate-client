import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const dashboardRoutes: Record<string, string> = {
  admin: "/dashboard/admin",
  customer: "/dashboard/customer",
  technician: "/dashboard/technician",
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check logged-in user session
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  // Guest protection
  if (!session?.user) {
    return NextResponse.redirect(
      new URL("/sign-in", request.url)
    );
  }

  const role = session.user.role;

  // Invalid role protection
  if (!role || !dashboardRoutes[role]) {
    return NextResponse.redirect(
      new URL("/sign-in", request.url)
    );
  }

  // Dashboard root redirect
  if (pathname === "/dashboard") {
    return NextResponse.redirect(
      new URL(dashboardRoutes[role], request.url)
    );
  }

  // Admin route protection
  if (
    pathname.startsWith("/dashboard/admin") &&
    role !== "admin"
  ) {
    return NextResponse.redirect(
      new URL(dashboardRoutes[role], request.url)
    );
  }

  // Customer route protection
  if (
    pathname.startsWith("/dashboard/customer") &&
    role !== "customer"
  ) {
    return NextResponse.redirect(
      new URL(dashboardRoutes[role], request.url)
    );
  }

  // Technician route protection
  if (
    pathname.startsWith("/dashboard/technician") &&
    role !== "technician"
  ) {
    return NextResponse.redirect(
      new URL(dashboardRoutes[role], request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/customer/:path*",
    "/dashboard/technician/:path*",
    "/dashboard/admin/:path*",
    "/dashboard/profile/:path*",
  ],
};