import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Users
  app.get(api.users.list.path, async (req, res) => {
    const users = await storage.getUsers();
    res.json(users);
  });
  app.post(api.users.create.path, async (req, res) => {
    try {
      const input = api.users.create.input.parse(req.body);
      const user = await storage.createUser(input);
      res.status(201).json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Academic
  app.get(api.academic.list.path, async (req, res) => {
    const data = await storage.getAcademicData();
    res.json(data);
  });
  app.post(api.academic.create.path, async (req, res) => {
    try {
      const input = api.academic.create.input.parse(req.body);
      const data = await storage.createAcademicData(input);
      res.status(201).json(data);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Research
  app.get(api.research.list.path, async (req, res) => {
    const data = await storage.getResearchData();
    res.json(data);
  });
  app.post(api.research.create.path, async (req, res) => {
    try {
      const input = api.research.create.input.parse(req.body);
      const data = await storage.createResearchData(input);
      res.status(201).json(data);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Infrastructure
  app.get(api.infrastructure.list.path, async (req, res) => {
    const data = await storage.getInfrastructureData();
    res.json(data);
  });
  app.post(api.infrastructure.create.path, async (req, res) => {
    try {
      const input = api.infrastructure.create.input.parse(req.body);
      const data = await storage.createInfrastructureData(input);
      res.status(201).json(data);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Financials
  app.get(api.financials.list.path, async (req, res) => {
    const data = await storage.getFinancialData();
    res.json(data);
  });
  app.post(api.financials.create.path, async (req, res) => {
    try {
      const input = api.financials.create.input.parse(req.body);
      const data = await storage.createFinancialData(input);
      res.status(201).json(data);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Reports
  app.get(api.reports.list.path, async (req, res) => {
    const data = await storage.getReports();
    res.json(data);
  });
  app.get(api.reports.get.path, async (req, res) => {
    const report = await storage.getReport(Number(req.params.id));
    if (!report) return res.status(404).json({ message: "Report not found" });
    res.json(report);
  });
  app.post(api.reports.create.path, async (req, res) => {
    try {
      const input = api.reports.create.input.parse(req.body);
      const data = await storage.createReport(input);
      res.status(201).json(data);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });
  app.patch(api.reports.update.path, async (req, res) => {
    try {
      const input = api.reports.update.input.parse(req.body);
      const data = await storage.updateReport(Number(req.params.id), input);
      res.json(data);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Seed Data (Basic)
  const existingUsers = await storage.getUsers();
  if (existingUsers.length === 0) {
    await storage.createUser({ username: "admin", password: "password", role: "super_admin", department: "Administration" });
    await storage.createUser({ username: "cs_head", password: "password", role: "dept_head", department: "Computer Science" });
    
    // Seed Academic
    await storage.createAcademicData({ department: "Computer Science", year: 2025, semester: "Spring", totalStudents: 120, passPercentage: 92, averageGrade: "3.4" });
    await storage.createAcademicData({ department: "Physics", year: 2025, semester: "Spring", totalStudents: 80, passPercentage: 85, averageGrade: "3.1" });

    // Seed Research
    await storage.createResearchData({ department: "Computer Science", title: "AI in Education", authors: "Dr. Smith, A. Doe", journal: "Tech Journal", publicationDate: "2024-11-15", citationCount: 12 });
    
    // Seed Financials
    await storage.createFinancialData({ department: "Computer Science", category: "Lab Equipment", budget: 50000, actual: 45000, fiscalYear: 2025 });
  }

  return httpServer;
}
