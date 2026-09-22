/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient, UserRole } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const password = process.env.ADMIN_DEFAULT_PASSWORD;
  if (!password || password.length < 8) {
    throw new Error(
      "Defina ADMIN_DEFAULT_PASSWORD no .env com pelo menos 8 caracteres antes de rodar o seed.",
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email: "admin@oficina.local" },
    update: {},
    create: {
      name: "Administrador",
      email: "admin@oficina.local",
      passwordHash,
      role: UserRole.ADMIN,
      active: true,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed executado com sucesso.");
  })
  .catch(async (error) => {
    console.error("Erro ao executar seed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
