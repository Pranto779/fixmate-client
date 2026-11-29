import { NextResponse } from "next/server";
import { headers } from "next/headers";
import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";

// POST /api/token
// Issues a JWT to the authenticated BetterAuth user.
// The JWT payload contains id, email, and role (from BetterAuth session).
// JWT_SECRET is server-only and never exposed to the browser.
export async function POST() {
  try {
    const headersList = await headers();

    const session = await auth.api.getSession({
      headers: headersList,
    });

    const user = session?.user;

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized. No active session." },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    return NextResponse.json({ token });
  } catch (error) {
    console.error("Token issuance error:", error);
    return NextResponse.json(
      { message: "Failed to issue token" },
      { status: 500 }
    );
  }
}
