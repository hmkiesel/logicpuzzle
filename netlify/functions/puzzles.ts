import type { Config, Context } from "@netlify/functions";
import { and, asc, inArray, SQL } from "drizzle-orm";
import { db } from "../../db/index";
import { puzzles, difficultyEnum, Difficulty } from "../../db/schema";

// GET /api/puzzles — summary list for the home page
export default async (req: Request, context: Context) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }
  const url = new URL(req.url);
  const difficulty = url.searchParams.get("difficulty");
  const size = url.searchParams.get("size");

  let difficultyArray: Difficulty[] = [];
  let sizeArray: string[] = [];

  difficultyArray = difficulty
    ? (difficulty.split(",") as Difficulty[])
    : difficultyEnum.enumValues;
  sizeArray = size ? size.split(",") : [];

  let filter = inArray(puzzles.difficulty, difficultyArray);
  filter =
    sizeArray.length > 0
      ? (and(filter, inArray(puzzles.size, sizeArray)) as SQL)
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
