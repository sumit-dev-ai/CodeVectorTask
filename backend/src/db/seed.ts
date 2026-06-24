import { db } from "../config/db.js";

const categories = [
  "Electronics",
  "Books",
  "Sports",
  "Fashion",
  "Home",
  "Beauty",
  "Gaming",
  "Office",
  "Toys",
  "Music",
];

const TOTAL_PRODUCTS = 200_000;
const BATCH_SIZE = 1000;

function generateProduct(index: number) {
  const categoryId = Math.floor(Math.random() * 10) + 1;

  const price = Number(
    (Math.random() * 5000 + 100).toFixed(2)
  );

  const createdAt = new Date(
    Date.now() -
      Math.floor(
        Math.random() * 365 * 24 * 60 * 60 * 1000
      )
  );

  return [
    categoryId,
    `Product ${index}`,
    price,
    createdAt,
    createdAt,
  ];
}

async function seed() {
  try {
    console.log("Starting seed...");

    console.log("Deleting existing data...");
    await db.query("DELETE FROM products");
    await db.query("DELETE FROM categories");

    await db.query("ALTER TABLE products AUTO_INCREMENT = 1");
    await db.query("ALTER TABLE categories AUTO_INCREMENT = 1");

    console.log("Inserting categories...");

    const categoryRows = categories.map((name) => [name]);

    await db.query(
      `
      INSERT INTO categories(name)
      VALUES ?
      `,
      [categoryRows]
    );

    console.log("Categories inserted");

    console.log("Generating products...");

    for (
      let offset = 0; offset < TOTAL_PRODUCTS; offset += BATCH_SIZE
    ) {
      const rows = [];

      for (let i = 0; i < BATCH_SIZE; i++) {
        rows.push(generateProduct(offset + i + 1));
      }

      await db.query(
        `
        INSERT INTO products
        (
          category_id,
          name,
          price,
          created_at,
          updated_at
        )
        VALUES ?
        `,
        [rows]
      );

    }

    console.log("Seed completed successfully");
  } catch (error) {
    console.error(error);
  } finally {
    await db.end();
  }
}

seed();