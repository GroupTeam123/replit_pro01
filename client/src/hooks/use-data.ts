import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useAuth } from "./use-auth";
import type { 
  InsertAcademic, InsertResearch, InsertInfrastructure, 
  InsertFinancial, InsertReport, User 
} from "@shared/schema";

// --- Academic Performance ---
export function useAcademic() {
  return useQuery({
    queryKey: [api.academic.list.path],
    queryFn: async () => {
      const res = await fetch(api.academic.list.path);
      if (!res.ok) throw new Error("Failed to fetch academic records");
      return api.academic.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateAcademic() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertAcademic) => {
      const res = await fetch(api.academic.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create academic record");
      return api.academic.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.academic.list.path] }),
  });
}

// --- Research ---
export function useResearch() {
  return useQuery({
    queryKey: [api.research.list.path],
    queryFn: async () => {
      const res = await fetch(api.research.list.path);
      if (!res.ok) throw new Error("Failed to fetch research records");
      return api.research.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateResearch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertResearch) => {
      const res = await fetch(api.research.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create research record");
      return api.research.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.research.list.path] }),
  });
}

// --- Infrastructure ---
export function useInfrastructure() {
  return useQuery({
    queryKey: [api.infrastructure.list.path],
    queryFn: async () => {
      const res = await fetch(api.infrastructure.list.path);
      if (!res.ok) throw new Error("Failed to fetch infrastructure records");
      return api.infrastructure.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateInfrastructure() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertInfrastructure) => {
      const res = await fetch(api.infrastructure.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create infrastructure record");
      return api.infrastructure.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.infrastructure.list.path] }),
  });
}

// --- Financials ---
export function useFinancials() {
  return useQuery({
    queryKey: [api.financials.list.path],
    queryFn: async () => {
      const res = await fetch(api.financials.list.path);
      if (!res.ok) throw new Error("Failed to fetch financial records");
      return api.financials.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateFinancial() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertFinancial) => {
      const res = await fetch(api.financials.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create financial record");
      return api.financials.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.financials.list.path] }),
  });
}

// --- Reports ---
export function useReports() {
  return useQuery({
    queryKey: [api.reports.list.path],
    queryFn: async () => {
      const res = await fetch(api.reports.list.path);
      if (!res.ok) throw new Error("Failed to fetch reports");
      return api.reports.list.responses[200].parse(await res.json());
    },
  });
}

export function useReport(id: number) {
  return useQuery({
    queryKey: [api.reports.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.reports.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Report not found");
      return api.reports.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertReport) => {
      const res = await fetch(api.reports.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create report");
      return api.reports.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.reports.list.path] }),
  });
}

export function useUpdateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<InsertReport>) => {
      const url = buildUrl(api.reports.update.path, { id });
      const res = await fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update report");
      return api.reports.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.reports.list.path] });
    },
  });
}
