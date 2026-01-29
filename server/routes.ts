import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { messages } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed database with a welcome message if empty
  if (db) {
    const existingMessages = await db.select().from(messages).limit(1);
    if (existingMessages.length === 0) {
      await storage.createMessage({
        name: "Replit Agent",
        email: "agent@replit.com",
        subject: "Welcome to your Portfolio",
        message: "This is a sample message to verify your database connection. Your contact form is ready to receive submissions!",
      });
      console.log("Seeded database with welcome message");
    }
  } else {
    // For MemStorage, always seed since it's fresh on start
    await storage.createMessage({
      name: "Replit Agent",
      email: "agent@replit.com",
      subject: "Welcome to your Portfolio",
      message: "This is a sample message to verify your database connection. Your contact form is ready to receive submissions!",
    });
    console.log("Seeded in-memory storage with welcome message");
  }

  return httpServer;
}
