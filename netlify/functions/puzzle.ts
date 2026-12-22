import type { Config, Context } from "@netlify/functions";
import { eq } from "drizzle-orm";
import { db } from "../../db/index";
import { puzzles } from "../../db/schema";
import { Puzzle } from "./types";

// GET /api/puzzles/:id — full puzzle record used by the game board
export default async (req: Request, context: Context) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  const [puzzle]: Puzzle[] = await db
    .select()
    .from(puzzles)
    .where(eq(puzzles.id, context.params.id));

  if (!puzzle) {
    return Response.json({ error: "Puzzle not found" }, { status: 404 });
  }

  return Response.json(puzzle);
};

export const config: Config = {
  path: "/api/puzzles/:id",
};
