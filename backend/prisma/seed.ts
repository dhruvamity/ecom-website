import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding products...');

  const products = [
    {
      id: "prod_vedic_500",
      name: "Pure Cow Ghee",
      description: "Experience the sacred nourishment of traditional Bilona method ghee, crafted from the milk of indigenous cows.",
      price: 550.00,
      stock: 100,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUf4AgyzcYwJunq8pmLUHgXupE4tIQCg5usCFM0d4r5Rhrs3rmX1P-W_62pXcKDBceNErcV9eYuW7fv7ZlZ-wMImCVRYGeI1QArPwIsLOoOWubkPUTU4e0gZcuxeB6IfutmcHW8OhTxWdEIVV08QqBEJd6BdyU9ejyjNA70ljUFTAmiJDw8RvUC1gYG3LaQKQ2RNArrFH9aU_AFt8f6hqo-JQd2OEGEff57AT1nTEa-MX7qdr4HBJU0Q"
    },
    {
      id: "prod_pure_1l",
      name: "Pure 1L",
      description: "Experience the sacred nourishment of traditional Bilona method ghee, crafted from the milk of indigenous cows.",
      price: 850.00,
      stock: 50,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkPIMflGAIL1Dk28bNtNCgbOgO-21Ih_Csw34BgK7sqJksH4yGWM8PSEeEwLedK8ROXN5WttjBPGSUCJo4HZ4R8FcjN3BWp0T05O6I_4LrR6qLOmN0TE42Q-bZfFyIo2Ln7KYnzueipseQbNuZudP13YH_JMjjgLN89paJW4YDe88ZuBSZC8Axnr0olCgGLMg2vIIjqmj9qgUIaa9Imj9Ca7tj_bo1T2kMGAx-jAi719Y0AvsFwuTUYg"
    },
    {
      id: "prod_family_2l",
      name: "Family 2L",
      description: "Experience the sacred nourishment of traditional Bilona method ghee, crafted from the milk of indigenous cows.",
      price: 1600.00,
      stock: 25,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_PNVxqND3oRXYAdCAcPSNGFZpN4pgL07mMIwz4euxhJVZ4EvrWtnuAPy6Cj5xbe5JyGhRY3t3EwUTvd-zWDUJ-XeFX6KEa_2n6zQaKEBR6C9ZSwOe6CYFzw6dOX1El73LGyF2CQ7K-CWlzzztg779G_n6JOX6WnvWmsjVgmJLdLNUDF2HFTGiDFFmbn_DJFF_8Dzre-I4NbF7W45MWOYUocDQCexzvaJA-h8xVxdrUT93NyX7kKYXLA"
    }
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {},
      create: product,
    });
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
