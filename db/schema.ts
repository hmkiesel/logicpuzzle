import {
  pgTable,
  text,
  jsonb,
  timestamp,
  pgEnum,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm/sql";

export const difficultyEnum = pgEnum("difficulty", ["easy", "medium", "hard"]);
export type Difficulty = (typeof difficultyEnum.enumValues)[number];

export const puzzles = pgTable(
  "puzzles",
  {
    // URL-friendly identifier, e.g. "game1" (used in /game/:id)
    id: text().primaryKey(),
    name: text(),
    difficulty: difficultyEnum("difficulty").default("medium").notNull(),
    size: text().notNull(),
    hints: jsonb().$type<string[]>().notNull().default([]),
    categories: jsonb().$type<string[][]>().notNull().default([]),
    categoryNames: jsonb().$type<string[]>().notNull().default([]),
    description: text().notNull(),
    answers: jsonb().$type<string[][]>().notNull().default([]),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    // Case-sensitive regex match (~)
    check("size_regex_check", sql`${table.size} ~ '^[0-9]\\*[0-9]$'`),
  ],
);

export type Puzzle = typeof puzzles.$inferSelect;
