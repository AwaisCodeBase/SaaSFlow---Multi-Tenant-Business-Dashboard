/**
 * Prisma Client singleton — Prisma v7 with pg adapter.
 *
 * Prisma v7 requires an explicit database adapter instead of reading
 * DATABASE_URL from the schema. We use @prisma/adapter-pg with a pg Pool
 * for connection pooling.
 *
 * The globalThis pattern prevents connection pool exhaustion during
 * Next.js hot-reloads in development.
 *
 * Import `db` everywhere in the app — never instantiate PrismaClient directly.
 */

import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set");
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  } as ConstructorParameters<typeof PrismaClient>[0]);
}

type PrismaClientInstance = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientInstance | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
