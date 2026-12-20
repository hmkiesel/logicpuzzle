CREATE TYPE "public"."difficulty" AS ENUM('easy', 'medium', 'hard');--> statement-breakpoint
ALTER TABLE "puzzles" ALTER COLUMN "difficulty" SET DEFAULT 'medium'::"public"."difficulty";--> statement-breakpoint
ALTER TABLE "puzzles" ALTER COLUMN "difficulty" SET DATA TYPE "public"."difficulty" USING "difficulty"::"public"."difficulty";--> statement-breakpoint
ALTER TABLE "puzzles" ADD CONSTRAINT "size_regex_check" CHECK ("puzzles"."size" ~ '^[0-9]\*[0-9]$');