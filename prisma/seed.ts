import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@apotekmtm.com" },
    update: {},
    create: {
      email: "admin@apotekmtm.com",
      password: hashedPassword,
      name: "Admin",
      role: "admin",
    },
  });

  await prisma.siteConfig.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "Apotek MTM",
      description: "Layanan kesehatan terpercaya",
      url: "https://apotekmtm.com",
      ogImage: "/og-image.jpg",
      phone: "+62 812-3456-7890",
      email: "info@apotekmtm.com",
      address: "Jl. Kesehatan No. 1, Jakarta",
      workingHours: "Senin - Sabtu: 08.00 - 21.00",
    },
  });

  console.log("✅ Seed complete. Admin: admin@apotekmtm.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
