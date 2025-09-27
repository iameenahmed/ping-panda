import { PrismaClient } from "@/lib/generated/prisma/client";

const prisma = new PrismaClient();

export const db = prisma;
