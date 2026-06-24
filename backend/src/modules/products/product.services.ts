import { db } from "../../config/db.js";
import { decodeCursor, encodeCursor } from "../../utils/cursor.js";
import type { GetProductsQuery } from "./product.validations.js";

export const getProductsService = async (queryParams: GetProductsQuery) => {
  const {
  limit=20, category, cursor, snapshot,} = queryParams;
  const snapshotTime =
  snapshot || new Date().toISOString();

  let query = `
                SELECT
                    p.id,
                    p.name,
                    p.price,
                    p.created_at,
                    p.updated_at,
                    c.name AS category_name
                FROM products p
                JOIN categories c
                    ON c.id = p.category_id
                    WHERE p.created_at <= ?
                `;
    const params: (string | number)[] = [
  snapshotTime,
];
if (category) {
    query += ` AND p.category_id = ? `;
    params.push(category);
}

if (cursor) {
  const decoded =
    decodeCursor(cursor);

  query += `
    AND (
          p.created_at < ?
          OR (
                p.created_at = ?
                AND p.id < ?
          )
    )
  `;

  params.push(
    decoded.createdAt,
    decoded.createdAt,
    decoded.id
  );
}

query += `
ORDER BY
    p.created_at DESC,
    p.id DESC
LIMIT ?
`;
params.push(limit + 1);


const [rows]: any =
  await db.query(query, params);

  let nextCursor = null;
let hasMore = false;

if (rows.length > limit) {
    hasMore= true
    const lastVisibleRow = rows[limit - 1];
    
    nextCursor = encodeCursor({
      createdAt:
        lastVisibleRow.created_at,
      id: lastVisibleRow.id,
    });
    rows.pop();
}



return {
  data: rows,
  nextCursor,
  hasMore,
  snapshot: snapshotTime,
};
};
