import { prisma } from "../src/lib/db";
import bcrypt from "bcryptjs";

async function main() {
  const alice = await prisma.user.upsert({
    where: { email: "alice@example.com" },
    update: {},
    create: {
      email: "alice@example.com",
      username: "alice",
      name: "Alice",
      passwordHash: await bcrypt.hash("password", 10),
    },
  });
  const bob = await prisma.user.upsert({
    where: { email: "bob@example.com" },
    update: {},
    create: {
      email: "bob@example.com",
      username: "bob",
      name: "Bob",
      passwordHash: await bcrypt.hash("password", 10),
    },
  });

  await prisma.post.createMany({
    data: [
      { authorId: alice.id, imageUrl: "/next.svg", caption: "Hello from Alice" },
      { authorId: bob.id, imageUrl: "/vercel.svg", caption: "Hello from Bob" },
    ],
  });

  console.log({ alice: alice.email, bob: bob.email });
}

main().finally(async () => {
  await prisma.$disconnect();
});
