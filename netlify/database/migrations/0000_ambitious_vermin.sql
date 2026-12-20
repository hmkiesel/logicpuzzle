CREATE TYPE "public"."difficulty" AS ENUM('easy', 'medium', 'hard');--> statement-breakpoint
CREATE TABLE "puzzles" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text,
	"difficulty" "difficulty" DEFAULT 'medium' NOT NULL,
	"size" text NOT NULL,
	"hints" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"categories" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"categoryNames" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"description" text NOT NULL,
	"answers" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "size_regex_check" CHECK ("puzzles"."size" ~ '^[0-9]\*[0-9]$')
);
