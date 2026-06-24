import { db } from "../../config/db.js";

export const getCategoriesService = async () => {
  const [rows] = await db.query(`
    SELECT
      id,
      name
    FROM categories
    ORDER BY name ASC
  `);

  return rows;
};