import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Export Auth & Chat models
export * from "./models/auth";
export * from "./models/chat";

// === AGRICULTURAL DATA ===

// Crops table for static/seasonal advice
export const crops = pgTable("crops", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  scientificName: text("scientific_name"),
  season: text("season").notNull(), // Kharif, Rabi, Zaid
  description: text("description").notNull(),
  imageUrl: text("image_url"),
  plantingPeriod: text("planting_period"),
  harvestPeriod: text("harvest_period"),
  waterRequirement: text("water_requirement"), // Low, Medium, High
  temperatureRange: text("temperature_range"),
});

// Government Schemes
export const schemes = pgTable("schemes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  eligibility: text("eligibility"),
  benefits: text("benefits"),
  applicationLink: text("application_link"),
  category: text("category"), // Subsidy, Insurance, Loan
});

// Soil Tests / Advisory History
export const soilTests = pgTable("soil_tests", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(), // Links to auth.users.id
  nitrogen: text("nitrogen"),
  phosphorus: text("phosphorus"),
  potassium: text("potassium"),
  phLevel: text("ph_level"),
  cropToGrow: text("crop_to_grow"),
  aiAdvice: text("ai_advice"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===
// (None strict needed for MVP, but good to have)

// === ZOD SCHEMAS ===
export const insertCropSchema = createInsertSchema(crops).omit({ id: true });
export const insertSchemeSchema = createInsertSchema(schemes).omit({ id: true });
export const insertSoilTestSchema = createInsertSchema(soilTests).omit({ id: true, createdAt: true });

// === TYPES ===
export type Crop = typeof crops.$inferSelect;
export type InsertCrop = z.infer<typeof insertCropSchema>;

export type Scheme = typeof schemes.$inferSelect;
export type InsertScheme = z.infer<typeof insertSchemeSchema>;

export type SoilTest = typeof soilTests.$inferSelect;
export type InsertSoilTest = z.infer<typeof insertSoilTestSchema>;

export type SoilAdvisoryRequest = {
  n: number;
  p: number;
  k: number;
  ph: number;
  crop?: string;
  language?: string; 
};

export type WeatherResponse = {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: { day: string; temp: number; icon: string }[];
};
