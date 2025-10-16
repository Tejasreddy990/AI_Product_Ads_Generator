import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini with proper error handling
const geminiKey = process.env.GEMINI_KEY;
export const gemini = geminiKey && !geminiKey.includes('your_') && !geminiKey.includes('your_gemini_api_key_here')
    ? new GoogleGenerativeAI(geminiKey)
    : null;

// Keep OpenAI for backward compatibility if needed
// import OpenAI from "openai";

// const openaiKey = process.env.OPENAI_KEY;
// export const clientOpenAi = openaiKey && !openaiKey.includes('your_')
//     ? new OpenAI({ apiKey: openaiKey })
//     : null;

