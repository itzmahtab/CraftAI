import { id } from "date-fns/locale";
import { date, integer, json, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  credits: integer().notNull().default(6),
});

export const projectsTable = pgTable("projects", {

  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  projectId: varchar({ length: 255 }).notNull(),
  userInput: varchar({ length: 255 }).notNull(),
  device: varchar({ length: 255 }).notNull(),
  createdOn:date().defaultNow(),
  config:json(),
  userId: varchar().references(() => usersTable.email).notNull(),

})