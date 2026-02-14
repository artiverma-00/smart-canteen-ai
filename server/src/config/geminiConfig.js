import { GoogleGenerativeAI } from "@google/generative-ai";

const geminiApiKey = process.env.GEMINI_API_KEY;

export const hasGeminiConfig = Boolean(geminiApiKey);

const genAI = hasGeminiConfig ? new GoogleGenerativeAI(geminiApiKey) : null;

export const geminiModel = genAI
  ? genAI.getGenerativeModel({ model: "gemini-1.5-flash" })
  : null;
