import { db } from "./db";
import { 
  users, academicPerformance, researchPublications, infrastructure, financials, reports,
  type User, type InsertUser,
  type AcademicPerformance, type InsertAcademic,
  type ResearchPublication, type InsertResearch,
  type Infrastructure, type InsertInfrastructure,
  type Financial, type InsertFinancial,
  type Report, type InsertReport
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getUsers(): Promise<User[]>;

  // Academic
  getAcademicData(): Promise<AcademicPerformance[]>;
  createAcademicData(data: InsertAcademic): Promise<AcademicPerformance>;

  // Research
  getResearchData(): Promise<ResearchPublication[]>;
  createResearchData(data: InsertResearch): Promise<ResearchPublication>;

  // Infrastructure
  getInfrastructureData(): Promise<Infrastructure[]>;
  createInfrastructureData(data: InsertInfrastructure): Promise<Infrastructure>;

  // Financials
  getFinancialData(): Promise<Financial[]>;
  createFinancialData(data: InsertFinancial): Promise<Financial>;

  // Reports
  getReports(): Promise<Report[]>;
  getReport(id: number): Promise<Report | undefined>;
  createReport(data: InsertReport): Promise<Report>;
  updateReport(id: number, data: Partial<InsertReport>): Promise<Report>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }
  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }
  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }
  async getUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  // Academic
  async getAcademicData(): Promise<AcademicPerformance[]> {
    return await db.select().from(academicPerformance).orderBy(desc(academicPerformance.year));
  }
  async createAcademicData(data: InsertAcademic): Promise<AcademicPerformance> {
    const [newEntry] = await db.insert(academicPerformance).values(data).returning();
    return newEntry;
  }

  // Research
  async getResearchData(): Promise<ResearchPublication[]> {
    return await db.select().from(researchPublications).orderBy(desc(researchPublications.publicationDate));
  }
  async createResearchData(data: InsertResearch): Promise<ResearchPublication> {
    const [newEntry] = await db.insert(researchPublications).values(data).returning();
    return newEntry;
  }

  // Infrastructure
  async getInfrastructureData(): Promise<Infrastructure[]> {
    return await db.select().from(infrastructure).orderBy(desc(infrastructure.createdAt));
  }
  async createInfrastructureData(data: InsertInfrastructure): Promise<Infrastructure> {
    const [newEntry] = await db.insert(infrastructure).values(data).returning();
    return newEntry;
  }

  // Financials
  async getFinancialData(): Promise<Financial[]> {
    return await db.select().from(financials).orderBy(desc(financials.fiscalYear));
  }
  async createFinancialData(data: InsertFinancial): Promise<Financial> {
    const [newEntry] = await db.insert(financials).values(data).returning();
    return newEntry;
  }

  // Reports
  async getReports(): Promise<Report[]> {
    return await db.select().from(reports).orderBy(desc(reports.createdAt));
  }
  async getReport(id: number): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.id, id));
    return report;
  }
  async createReport(data: InsertReport): Promise<Report> {
    const [newReport] = await db.insert(reports).values(data).returning();
    return newReport;
  }
  async updateReport(id: number, data: Partial<InsertReport>): Promise<Report> {
    const [updatedReport] = await db.update(reports).set(data).where(eq(reports.id, id)).returning();
    return updatedReport;
  }
}

export const storage = new DatabaseStorage();
