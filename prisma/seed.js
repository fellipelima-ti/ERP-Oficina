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

  if (process.env.SEED_DEMO_DATA === "true") {
    await seedDemoData();
  }
}

async function seedDemoData() {
  await prisma.companyProfile.upsert({
    where: { cnpj: "00000000000191" },
    update: {},
    create: {
      legalName: "Oficina Demo LTDA",
      tradeName: "Oficina Demo",
      cnpj: "00000000000191",
      phone: "(11) 4000-0000",
      email: "contato@oficinademo.local",
      addressStreet: "Rua das Oficinas",
      addressNumber: "123",
      addressDistrict: "Centro",
      addressCity: "Sao Paulo",
      addressState: "SP",
      addressZipCode: "01000-000",
      taxRegime: "SIMPLES_NACIONAL",
      fiscalEnvironment: "HOMOLOGACAO",
    },
  });

  const joao = await prisma.customer.upsert({
    where: { document: "11144477735" },
    update: {},
    create: {
      name: "Joao Silva",
      document: "11144477735",
      phone: "(11) 98888-0001",
      email: "joao.silva@example.com",
      address: "Av. Paulista, 1000 - Sao Paulo/SP",
    },
  });

  const maria = await prisma.customer.upsert({
    where: { document: "22255588846" },
    update: {},
    create: {
      name: "Maria Oliveira",
      document: "22255588846",
      phone: "(11) 98888-0002",
      email: "maria.oliveira@example.com",
      address: "Rua Augusta, 500 - Sao Paulo/SP",
    },
  });

  const cg160 = await prisma.vehicle.upsert({
    where: { plate: "ABC1D23" },
    update: {},
    create: {
      customerId: joao.id,
      plate: "ABC1D23",
      brand: "Honda",
      model: "CG 160 Start",
      year: 2022,
      color: "Vermelha",
      fuelType: "Flex",
      transmission: "Manual",
      mileage: 12500,
      chassis: "9C2KC1234NR000001",
    },
  });

  await prisma.vehicle.upsert({
    where: { plate: "XYZ2E34" },
    update: {},
    create: {
      customerId: maria.id,
      plate: "XYZ2E34",
      brand: "Yamaha",
      model: "Factor 125",
      year: 2021,
      color: "Preta",
      fuelType: "Flex",
      transmission: "Manual",
      mileage: 20800,
      chassis: "9C6KE0870MR000002",
    },
  });

  const oleoOffer = await prisma.part.upsert({
    where: { sku: "OL-001" },
    update: {},
    create: {
      sku: "OL-001",
      name: "Oleo 10W30 Semissintetico (1L)",
      unit: "UN",
      category: "Lubrificantes",
      costPrice: 18,
      salePrice: 32,
      stockQuantity: 40,
      minimumStock: 10,
    },
  });

  await prisma.part.upsert({
    where: { sku: "VL-002" },
    update: {},
    create: {
      sku: "VL-002",
      name: "Vela de ignicao",
      unit: "UN",
      category: "Motor",
      costPrice: 12,
      salePrice: 25,
      stockQuantity: 25,
      minimumStock: 5,
    },
  });

  await prisma.part.upsert({
    where: { sku: "PF-003" },
    update: {},
    create: {
      sku: "PF-003",
      name: "Pastilha de freio dianteira",
      unit: "PAR",
      category: "Freios",
      costPrice: 35,
      salePrice: 65,
      stockQuantity: 15,
      minimumStock: 4,
    },
  });

  const revisao = await prisma.serviceCatalog.upsert({
    where: { id: "seed-servico-revisao" },
    update: {},
    create: {
      id: "seed-servico-revisao",
      name: "Revisao geral",
      description: "Checagem de freios, suspensao, correntes e fluidos",
      defaultPrice: 150,
    },
  });

  const existingOrder = await prisma.serviceOrder.findFirst({
    where: { vehicleId: cg160.id, complaint: { contains: "Revisao" } },
  });

  if (!existingOrder) {
    const order = await prisma.serviceOrder.create({
      data: {
        customerId: joao.id,
        vehicleId: cg160.id,
        status: "EM_EXECUCAO",
        complaint: "Revisao dos 10 mil km + barulho no freio dianteiro",
        mileageIn: 12500,
        subtotalServices: revisao.defaultPrice ?? 150,
        subtotalParts: oleoOffer.salePrice,
        totalValue: Number(revisao.defaultPrice ?? 150) + Number(oleoOffer.salePrice),
      },
    });

    await prisma.serviceOrderItem.create({
      data: {
        serviceOrderId: order.id,
        itemType: "SERVICO",
        serviceCatalogId: revisao.id,
        description: revisao.name,
        quantity: 1,
        unitPrice: revisao.defaultPrice ?? 150,
        totalPrice: revisao.defaultPrice ?? 150,
      },
    });

    await prisma.serviceOrderItem.create({
      data: {
        serviceOrderId: order.id,
        itemType: "PECA",
        partId: oleoOffer.id,
        description: oleoOffer.name,
        quantity: 1,
        unitPrice: oleoOffer.salePrice,
        totalPrice: oleoOffer.salePrice,
      },
    });
  }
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
