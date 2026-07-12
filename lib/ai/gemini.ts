import "server-only";

import { GoogleGenAI } from "@google/genai";

import { getRequiredEnvVar } from "../utils/env";

const geminiApiKey = getRequiredEnvVar("GEMINI_API_KEY");

export const geminiClient = new GoogleGenAI({ apiKey: geminiApiKey });