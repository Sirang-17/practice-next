import { NextResponse } from "next/server";
import { verifyToken, isAdmin } from "./lib/auth";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.redirect(new URL("/login", req.url));
  if (req.nextUrl.pathname.startsWith("/dashboard/admin") && !isAdmin(token)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard", "/dashboard/admin/:path*"] };