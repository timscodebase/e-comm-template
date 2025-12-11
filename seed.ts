import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./src/lib/server/db/schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

const client = createClient({ url: process.env.DATABASE_URL });
const db = drizzle(client, { schema });

async function main() {
  console.log("🌱 Starting seed...");

  try {
    // 1. Fetch data from Platzi Fake API
    console.log("Fetching data from API...");
    // FIXED: Corrected hostname from api.escuelajsx.co to api.escuelajs.co
    const response = await fetch(
      "https://api.escuelajs.co/api/v1/products?offset=0&limit=20",
    );

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid data format received from API");
    }

    // 2. Map data to our schema
    const products = data.map((item: any) => ({
      title: item.title,
      price: item.price,
      description: item.description,
      // Clean up image URL (Platzi sometimes returns arrays or JSON strings in image fields)
      image: Array.isArray(item.images) ? item.images[0] : item.images,
      category: item.category.name,
    }));

    // 3. Clear existing products (optional, careful in prod!)
    // await db.delete(schema.product);

    // 4. Insert into DB
    console.log(`Inserting ${products.length} products...`);
    await db.insert(schema.product).values(products);

    console.log("✅ Seeding complete!");
  } catch (e) {
    console.error("xh Seeding failed:", e);
  } finally {
    client.close();
  }
}

main();
