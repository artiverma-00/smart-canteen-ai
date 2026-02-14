import { geminiModel, hasGeminiConfig } from "../config/geminiConfig.js";

function extractJson(text) {
  const cleaned = text.replace(/```json|```/gi, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return { raw: cleaned };
  }
}

async function generateJsonResponse(prompt) {
  if (!hasGeminiConfig || !geminiModel) {
    throw new Error("Gemini API is not configured.");
  }

  const result = await geminiModel.generateContent(prompt);
  const responseText = result?.response?.text?.() || "";
  return extractJson(responseText);
}

export async function predictDemand(orderData = []) {
  const prompt = `Analyze this 30-day canteen sales data and predict tomorrow's item-wise demand with quantity recommendation. Return JSON format only.\n\nData:\n${JSON.stringify(orderData)}`;
  return generateJsonResponse(prompt);
}

export async function analyzeWaste(wasteData = []) {
  const prompt = `Analyze the following food waste data and return key waste hotspots and reduction actions in JSON only.\n\nData:\n${JSON.stringify(wasteData)}`;
  return generateJsonResponse(prompt);
}

export async function optimizeMenu(menuData = []) {
  const prompt = `Suggest menu optimization opportunities based on sales and waste trends. Return JSON only with recommended_additions and recommended_removals arrays.\n\nData:\n${JSON.stringify(menuData)}`;
  return generateJsonResponse(prompt);
}
