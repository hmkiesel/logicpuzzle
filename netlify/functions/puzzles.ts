import type { Config } from "@netlify/functions";
import { and, asc, inArray, SQL } from "drizzle-orm";
import { db } from "../../db/index";
import { puzzles, difficultyEnum } from "../../db/schema";

// GET /api/puzzles — summary list for the home page
export default async (req: Request) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }
  const { difficulties = difficultyEnum.enumValues, sizes = [] } =
    await req.json();

  let filter = inArray(puzzles.difficulty, difficulties);
  filter =
    sizes.length > 0
      ? (and(filter, inArray(puzzles.size, sizes)) as SQL)
      : filter;

  const rows = await db
    .select({
      id: puzzles.id,
      description: puzzles.description,
      difficulty: puzzles.difficulty,
      size: puzzles.size,
    })
    .from(puzzles)
    .where(filter)
    .orderBy(asc(puzzles.createdAt), asc(puzzles.id));

  return Response.json(rows);
};

export const config: Config = {
  path: "/api/puzzles",
};
