import { z } from 'zod';
import { insertCropSchema, insertSchemeSchema, insertSoilTestSchema, crops, schemes, soilTests } from './schema';

// Shared error schemas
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
  weather: {
    get: {
      method: 'GET' as const,
      path: '/api/weather' as const,
      input: z.object({
        lat: z.coerce.number(),
        lon: z.coerce.number(),
        lang: z.string().optional().default('en'),
      }),
      responses: {
        200: z.object({
          location: z.string(),
          temperature: z.number(),
          condition: z.string(),
          humidity: z.number(),
          windSpeed: z.number(),
          icon: z.string(),
          forecast: z.array(z.object({
            date: z.string(),
            maxTemp: z.number(),
            minTemp: z.number(),
            condition: z.string(),
            icon: z.string()
          }))
        }),
        500: errorSchemas.internal
      }
    }
  },
  crops: {
    list: {
      method: 'GET' as const,
      path: '/api/crops' as const,
      input: z.object({
        season: z.string().optional(),
        lang: z.string().optional().default('en'),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof crops.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/crops/:id' as const,
      responses: {
        200: z.custom<typeof crops.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  schemes: {
    list: {
      method: 'GET' as const,
      path: '/api/schemes' as const,
      input: z.object({
        category: z.string().optional(),
        lang: z.string().optional().default('en'),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof schemes.$inferSelect>()),
      },
    },
  },
  soil: {
    analyze: {
      method: 'POST' as const,
      path: '/api/soil/analyze' as const,
      input: z.object({
        n: z.number(),
        p: z.number(),
        k: z.number(),
        ph: z.number(),
        crop: z.string().optional(),
        lang: z.string().optional().default('en'),
      }),
      responses: {
        200: z.object({
          advice: z.string(),
          markdown: z.string(),
        }),
        500: errorSchemas.internal
      }
    }
  }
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
