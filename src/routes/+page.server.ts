import { db } from "$lib/server/db";
import * as schema from "$lib/server/db/schema";

export const load = async () => {
  const products = await db.select().from(schema.product);
  return { products };
};
