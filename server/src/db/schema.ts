import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const todos = sqliteTable("todos", {
	id: text("id").primaryKey(),
	title: text("title").notNull(),
	completed: integer("completed", { mode: "boolean" }).notNull().default(false),
	amount: integer("amount", { mode: "number" }).notNull().default(0),
	createdAt: integer("created_at", { mode: "number" })
		.default(sql`(strftime('%s', 'now'))`)
		.notNull(),
	updatedAt: integer("updated_at", { mode: "number" })
		.$onUpdate(() => sql`strftime('%s', 'now')`)
		.default(sql`(strftime('%s', 'now'))`)
		.notNull(),
});
