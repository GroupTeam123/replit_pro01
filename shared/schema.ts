import { pgTable, text, serial, integer, boolean, timestamp, jsonb, date, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoles = ["super_admin", "dept_head", "viewer"] as const;
export const reportStatus = ["pending", "under_review", "approved"] as const;

// Users Table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(), // Will be hashed or managed by auth
  role: text("role", { enum: userRoles }).notNull().default("viewer"),
  department: text("department"), // Optional, for Dept Heads
  createdAt: timestamp("created_at").defaultNow(),
});

// Academic Performance
export const academicPerformance = pgTable("academic_performance", {
  id: serial("id").primaryKey(),
  department: text("department").notNull(),
  year: integer("year").notNull(),
  semester: text("semester").notNull(),
  totalStudents: integer("total_students").notNull(),
  passPercentage: integer("pass_percentage").notNull(),
  averageGrade: text("average_grade").notNull(), // e.g., "A-" or "3.5"
  createdAt: timestamp("created_at").defaultNow(),
});

// Research & Publications
export const researchPublications = pgTable("research_publications", {
  id: serial("id").primaryKey(),
  department: text("department").notNull(),
  title: text("title").notNull(),
  authors: text("authors").notNull(),
  journal: text("journal").notNull(),
  publicationDate: date("publication_date").notNull(),
  citationCount: integer("citation_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Infrastructure
export const infrastructure = pgTable("infrastructure", {
  id: serial("id").primaryKey(),
  department: text("department").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  cost: integer("cost").notNull(), // In cents or base currency unit
  status: text("status").notNull(), // Planned, In Progress, Completed
  completionDate: date("completion_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Financials
export const financials = pgTable("financials", {
  id: serial("id").primaryKey(),
  department: text("department").notNull(),
  category: text("category").notNull(), // e.g., "Equipment", "Salaries"
  budget: integer("budget").notNull(),
  actual: integer("actual").notNull(),
  fiscalYear: integer("fiscal_year").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Reports (Report Builder)
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  department: text("department").notNull(),
  createdBy: integer("created_by").references(() => users.id),
  status: text("status", { enum: reportStatus }).notNull().default("pending"),
  content: jsonb("content").notNull(), // Stores the blocks (text, charts config)
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertAcademicSchema = createInsertSchema(academicPerformance).omit({ id: true, createdAt: true });
export const insertResearchSchema = createInsertSchema(researchPublications).omit({ id: true, createdAt: true });
export const insertInfrastructureSchema = createInsertSchema(infrastructure).omit({ id: true, createdAt: true });
export const insertFinancialsSchema = createInsertSchema(financials).omit({ id: true, createdAt: true });
export const insertReportSchema = createInsertSchema(reports).omit({ id: true, createdAt: true, updatedAt: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type AcademicPerformance = typeof academicPerformance.$inferSelect;
export type InsertAcademic = z.infer<typeof insertAcademicSchema>;

export type ResearchPublication = typeof researchPublications.$inferSelect;
export type InsertResearch = z.infer<typeof insertResearchSchema>;

export type Infrastructure = typeof infrastructure.$inferSelect;
export type InsertInfrastructure = z.infer<typeof insertInfrastructureSchema>;

export type Financial = typeof financials.$inferSelect;
export type InsertFinancial = z.infer<typeof insertFinancialsSchema>;

export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
