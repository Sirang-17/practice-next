import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/auth";
import { cookies } from "next/headers";

export async function GET() {
  const products = await prisma.product.findMany();
  return Response.json(products);
}

export async function POST(req) {
  const token = cookies().get("token")?.value;
  if (!isAdmin(token)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const product = await prisma.product.create({ data: { name: body.name, price: body.price } });
  return Response.json(product);
}