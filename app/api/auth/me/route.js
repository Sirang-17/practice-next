import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

export async function GET() {
  const token = cookies().get("token")?.value;
  if (!token) return Response.json({ user: null });
  const decoded = verifyToken(token);
  return Response.json({ user: decoded });
}