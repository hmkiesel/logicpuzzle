ALTER TABLE "puzzles" ADD COLUMN "categories" jsonb DEFAULT '[]' NOT NULL;--> statement-breakpoint
ALTER TABLE "puzzles" ADD COLUMN "categoryNames" jsonb DEFAULT '[]' NOT NULL;--> statement-breakpoint
ALTER TABLE "puzzles" ADD COLUMN "description" text NOT NULL;--> statement-breakpoint
ALTER TABLE "puzzles" DROP COLUMN "top_labels";--> statement-breakpoint
ALTER TABLE "puzzles" DROP COLUMN "side_labels";--> statement-breakpoint
ALTER TABLE "puzzles" ALTER COLUMN "name" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "puzzles" ALTER COLUMN "size" SET DATA TYPE text USING "size"::text;