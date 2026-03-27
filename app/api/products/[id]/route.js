import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/auth";
import { cookies } from "next/headers";

export async function DELETE(req, { params }) {
  const token = cookies().get("token")?.value;
  if (!isAdmin(token)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  await prisma.product.delete({ where: { id: parseInt(params.id) } });
  return Response.json({ message: "Deleted" });
}