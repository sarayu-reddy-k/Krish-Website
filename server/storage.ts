import { db } from "./db";
import { crops, schemes, soilTests, type Crop, type InsertCrop, type Scheme, type InsertScheme, type SoilTest, type InsertSoilTest } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Crops
  getCrops(): Promise<Crop[]>;
  getCrop(id: number): Promise<Crop | undefined>;
  createCrop(crop: InsertCrop): Promise<Crop>;

  // Schemes
  getSchemes(): Promise<Scheme[]>;
  createScheme(scheme: InsertScheme): Promise<Scheme>;

  // Soil Tests
  createSoilTest(test: InsertSoilTest): Promise<SoilTest>;
  getSoilTests(userId: string): Promise<SoilTest[]>;
}

export class DatabaseStorage implements IStorage {
  // Crops
  async getCrops(): Promise<Crop[]> {
    return await db.select().from(crops);
  }

  async getCrop(id: number): Promise<Crop | undefined> {
    const [crop] = await db.select().from(crops).where(eq(crops.id, id));
    return crop;
  }

  async createCrop(insertCrop: InsertCrop): Promise<Crop> {
    const [crop] = await db.insert(crops).values(insertCrop).returning();
    return crop;
  }

  // Schemes
  async getSchemes(): Promise<Scheme[]> {
    return await db.select().from(schemes);
  }

  async createScheme(insertScheme: InsertScheme): Promise<Scheme> {
    const [scheme] = await db.insert(schemes).values(insertScheme).returning();
    return scheme;
  }

  // Soil Tests
  async createSoilTest(insertSoilTest: InsertSoilTest): Promise<SoilTest> {
    const [test] = await db.insert(soilTests).values(insertSoilTest).returning();
    return test;
  }

  async getSoilTests(userId: string): Promise<SoilTest[]> {
    return await db.select().from(soilTests).where(eq(soilTests.userId, userId));
  }
}

export const storage = new DatabaseStorage();
