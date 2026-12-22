import type { Config, Context } from "@netlify/functions";
import { and, asc, eq, inArray, sql, SQL } from "drizzle-orm";
import { db } from "../../db/index";
import {
  puzzles,
  difficultyEnum,
  Difficulty,
  solvedPuzzles,
} from "../../db/schema";
import { auth } from "../../db/auth.js";
import { PuzzleDefinition } from "./types";

// GET /api/puzzles — summary list for the home page
export default async (req: Request) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }
  // Check if a user is logged in (returns null if guest)
  const session = await auth.api.getSession({ headers: req.headers });
  const userId = session?.user?.id;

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

  let query = db
    .select({
      id: puzzles.id,
      description: puzzles.description,
      difficulty: puzzles.difficulty,
      size: puzzles.size,
      solved: userId
        ? sql`(${solvedPuzzles.puzzleId} IS NOT NULL)`.mapWith(Boolean)
        : sql`false`.mapWith(Boolean),
    })
    .from(puzzles)
    .$dynamic();

  if (userId) {
    query = query.leftJoin(
      solvedPuzzles,
      and(
        eq(solvedPuzzles.puzzleId, puzzles.id),
        eq(solvedPuzzles.userId, userId),
      ),
    );
  }
  query = query.where(filter).orderBy(asc(puzzles.createdAt), asc(puzzles.id));

  const rows: PuzzleDefinition[] = await query;

  return Response.json(rows);
};

export const config: Config = {
  path: "/api/puzzles",
};
