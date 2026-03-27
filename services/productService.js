import { prisma } from "@/lib/prisma";

export async function getAllProducts() {
  return prisma.product.findMany();
}

export async function createProduct(data) {
  return prisma.product.create({
    data: {
      name: data.name,
      price: data.price
    }
  });
}

export async function deleteProduct(id) {
  return prisma.product.delete({
    where: { id }
  });
}