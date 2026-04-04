import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// TODO: auth adapter will extend this schema
// When adding an auth library, install its Prisma adapter and pass the
// PrismaClient instance to the adapter (e.g. PrismaAdapter(prisma)).

// Prisma v7 requires a driver adapter — DATABASE_URL is passed here at runtime,
// not in schema.prisma (see prisma.config.ts for CLI/migrations config).
function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
