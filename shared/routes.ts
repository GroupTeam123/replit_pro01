import { z } from 'zod';
import { 
  insertUserSchema, insertAcademicSchema, insertResearchSchema, 
  insertInfrastructureSchema, insertFinancialsSchema, insertReportSchema,
  users, academicPerformance, researchPublications, infrastructure, financials, reports
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  users: {
    list: {
      method: 'GET' as const,
      path: '/api/users',
      responses: {
        200: z.array(z.custom<typeof users.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/users/:id',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/users',
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  academic: {
    list: {
      method: 'GET' as const,
      path: '/api/academic',
      responses: {
        200: z.array(z.custom<typeof academicPerformance.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/academic',
      input: insertAcademicSchema,
      responses: {
        201: z.custom<typeof academicPerformance.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  research: {
    list: {
      method: 'GET' as const,
      path: '/api/research',
      responses: {
        200: z.array(z.custom<typeof researchPublications.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/research',
      input: insertResearchSchema,
      responses: {
        201: z.custom<typeof researchPublications.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  infrastructure: {
    list: {
      method: 'GET' as const,
      path: '/api/infrastructure',
      responses: {
        200: z.array(z.custom<typeof infrastructure.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/infrastructure',
      input: insertInfrastructureSchema,
      responses: {
        201: z.custom<typeof infrastructure.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  financials: {
    list: {
      method: 'GET' as const,
      path: '/api/financials',
      responses: {
        200: z.array(z.custom<typeof financials.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/financials',
      input: insertFinancialsSchema,
      responses: {
        201: z.custom<typeof financials.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  reports: {
    list: {
      method: 'GET' as const,
      path: '/api/reports',
      responses: {
        200: z.array(z.custom<typeof reports.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/reports/:id',
      responses: {
        200: z.custom<typeof reports.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/reports',
      input: insertReportSchema,
      responses: {
        201: z.custom<typeof reports.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PATCH' as const,
      path: '/api/reports/:id',
      input: insertReportSchema.partial(),
      responses: {
        200: z.custom<typeof reports.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
