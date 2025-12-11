import { db } from "$lib/server/db";
import * as schema from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { error } from "@sveltejs/kit";

export const load = async ({ params }) => {
  const id = Number(params.id);

  const result = await db
    .select()
    .from(schema.product)
    .where(eq(schema.product.id, id));
  const product = result[0];

  if (!product) {
    error(404, "Product not found");
  }

  return { product };
};
