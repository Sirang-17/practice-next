import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { createToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req) {
  const body = await req.json();
  const user = await prisma.user.findUnique({ where: { email: body.email } });
  if (!user || !(await bcrypt.compare(body.password, user.password))) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }
  const token = createToken(user);
  cookies().set("token", token);
  return Response.json({ message: "Logged in" });
}