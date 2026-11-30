import { NextResponse } from "next/server";
import { headers } from "next/headers";
import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";

// POST /api/token
export async function POST() {
  const responseHeaders = {
    "Cache-Control": "no-store, no-cache, must-revalidate, private",
    Pragma: "no-cache",
  };

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      console.error("JWT_SECRET is not configured");

      return NextResponse.json(
        { message: "Server authentication configuration error" },
        { status: 500, headers: responseHeaders }
      );
    }

    const headersList = await headers();

    const session = await auth.api.getSession({
      headers: headersList,
    });

    const user = session?.user;

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized. No active session." },
        { status: 401, headers: responseHeaders }
      );
    }

    const allowedRoles = ["admin", "customer", "technician"];

    if (!user.role || !allowedRoles.includes(user.role)) {
      return NextResponse.json(
        { message: "Forbidden. Invalid user role." },
        { status: 403, headers: responseHeaders }
      );
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      secret,
      {
        algorithm: "HS256",
        expiresIn: "7d",
      }
    );

    return NextResponse.json(
      { token },
      { status: 200, headers: responseHeaders }
    );
  } catch (error) {
    console.error("Token issuance error:", error);

    return NextResponse.json(
      { message: "Failed to issue token" },
      { status: 500, headers: responseHeaders }
    );
  }
}