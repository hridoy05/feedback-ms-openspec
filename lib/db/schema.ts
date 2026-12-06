import { pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const feedbackTypeValues = ["bug", "idea", "other"] as const;
export const feedbackStatusValues = [
  "new",
  "in progress",
  "done",
  "declined",
] as const;

export const feedbackTypeEnum = pgEnum("feedback_type", feedbackTypeValues);
export const feedbackStatusEnum = pgEnum(
  "feedback_status",
  feedbackStatusValues,
);

export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  type: feedbackTypeEnum("type").notNull(),
  status: feedbackStatusEnum("status").notNull().default("new"),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Feedback = typeof feedback.$inferSelect;
export type NewFeedback = typeof feedback.$inferInsert;
