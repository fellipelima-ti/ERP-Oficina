/* eslint-disable no-console */
const { PrismaClient, UserRole } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@oficina.local" },
    update: {},
    create: {
      name: "Administrador",
      email: "admin@oficina.local",
      passwordHash: "trocar-por-hash-seguro",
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
