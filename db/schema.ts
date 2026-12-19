import { pgTable, text, jsonb, timestamp } from "drizzle-orm/pg-core";

export const puzzles = pgTable("puzzles", {
  // URL-friendly identifier, e.g. "game1" (used in /game/:id)
  id: text().primaryKey(),
  name: text(),
  difficulty: text().notNull(),
  size: text().notNull(),
  hints: jsonb().$type<string[]>().notNull().default([]),
  categories: jsonb().$type<string[][]>().notNull().default([]),
  categoryNames: jsonb().$type<string[]>().notNull().default([]),
  description: text().notNull(),
  answers: jsonb().$type<string[][]>().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Puzzle = typeof puzzles.$inferSelect;
