import { integer, pgTable, primaryKey, text, timestamp } from "drizzle-orm/pg-core";

export const preorderAccounts = pgTable("preorder_accounts", {
  clerkUserId: text("clerk_user_id").primaryKey(),
  email: text("email").notNull(),
  productSlug: text("product_slug").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  lastStatusEmailAt: timestamp("last_status_email_at", { withTimezone: true }),
  emailsSent: integer("emails_sent").notNull().default(0),
  unsubscribed: timestamp("unsubscribed_at", { withTimezone: true }),
  unsubscribeToken: text("unsubscribe_token").notNull().unique(),
});

export const nextMonthVotes = pgTable(
  "next_month_votes",
  {
    pollId: text("poll_id").notNull(),
    clerkUserId: text("clerk_user_id").notNull(),
    productSlug: text("product_slug").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.pollId, table.clerkUserId] })],
);
