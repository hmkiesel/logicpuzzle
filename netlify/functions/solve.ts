// netlify/functions/solve.js
import { Config } from "@netlify/functions";
import { auth } from "../../db/auth.js";
import { db } from "../../db/index.js";
import { solvedPuzzles } from "../../db/schema.js";

export default async (req: Request) => {
  const session = await auth.api.getSession({ headers: req.headers });

  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { puzzleId } = await req.json();

  await db
    .insert(solvedPuzzles)
    .values({ userId: session.user.id, puzzleId })
    .onConflictDoNothing();

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};

export const config: Config = {
  path: "/api/solve",
};
