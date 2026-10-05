import "dotenv/config";
import { PrismaClient } from "./src/generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

try {
  const migrations = await prisma.$queryRaw`
    SELECT
      migration_name,
      finished_at,
      rolled_back_at,
      applied_steps_count
    FROM "_prisma_migrations"
    ORDER BY started_at;
  `;

  console.table(migrations);
} catch (error) {
  console.error(error);
} finally {
  await prisma.$disconnect();
}
