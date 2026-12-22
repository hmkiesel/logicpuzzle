import { puzzles } from "../../db/schema";

export type Puzzle = typeof puzzles.$inferSelect;
export type PuzzleDefinition = Pick<
  Puzzle,
  "id" | "description" | "size" | "difficulty"
> & {
  solved: boolean;
};
