import type { Config } from "@netlify/functions";
import { asc } from "drizzle-orm";
import { db } from "../../db/index.js";
import { puzzles } from "../../db/schema.js";

// GET /api/puzzles — summary list for the home page
export default async (req: Request) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  const rows = await db
    .select({
      id: puzzles.id,
      description: puzzles.description,
      difficulty: puzzles.difficulty,
      size: puzzles.size,
    })
    .from(puzzles)
    .orderBy(asc(puzzles.createdAt), asc(puzzles.id));

  return Response.json(rows);
};

export const config: Config = {
  path: "/api/puzzles",
};
