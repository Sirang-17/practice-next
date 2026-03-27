import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function createUser(data) {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return prisma.user.create({
    data: {
      email: data.email,
      password: hashedPassword
    }
  });
}

export async function getUserByEmail(email) {
  return prisma.user.findUnique({
    where: { email }
  });
}