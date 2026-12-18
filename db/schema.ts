import { pgTable, text, integer, jsonb, timestamp } from "drizzle-orm/pg-core";

export const puzzles = pgTable("puzzles", {
  // URL-friendly identifier, e.g. "game1" (used in /game/:id)
  id: text().primaryKey(),
  name: text().notNull(),
  difficulty: text().notNull(),
  size: integer().notNull(),
  hints: jsonb().$type<string[]>().notNull().default([]),
  topLabels: jsonb("top_labels").$type<string[]>().notNull().default([]),
  sideLabels: jsonb("side_labels").$type<string[]>().notNull().default([]),
  answers: jsonb().$type<number[][]>().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Puzzle = typeof puzzles.$inferSelect;
