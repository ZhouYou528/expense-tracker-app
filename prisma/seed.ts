const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const defaultCategories = [
  { name: "餐饮", nameEn: "Food & Dining", icon: "UtensilsCrossed" },
  { name: "交通", nameEn: "Transport", icon: "Car" },
  { name: "购物", nameEn: "Shopping", icon: "ShoppingBag" },
  { name: "娱乐", nameEn: "Entertainment", icon: "Gamepad2" },
  { name: "住房", nameEn: "Housing", icon: "Home" },
  { name: "医疗", nameEn: "Medical", icon: "Heart" },
  { name: "教育", nameEn: "Education", icon: "GraduationCap" },
  { name: "其他", nameEn: "Other", icon: "CircleDollarSign" },
];

async function main() {
  const existing = await prisma.expenseCategory.findFirst({ where: { userId: null } });
  if (existing) {
    console.log("Default categories already exist, skip seed.");
    return;
  }
  for (const c of defaultCategories) {
    await prisma.expenseCategory.create({
      data: {
        name: c.name,
        icon: c.icon,
        userId: null,
      },
    });
  }
  console.log("Seeded default expense categories.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
