CREATE TABLE "puzzles" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"difficulty" text NOT NULL,
	"size" integer NOT NULL,
	"hints" jsonb DEFAULT '[]' NOT NULL,
	"top_labels" jsonb DEFAULT '[]' NOT NULL,
	"side_labels" jsonb DEFAULT '[]' NOT NULL,
	"answers" jsonb DEFAULT '[]' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
