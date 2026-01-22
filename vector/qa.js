import OpenAI from "openai";
import { semanticSearch } from "./search.js";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function answerQuestion(question) {
  // 1️⃣ Decide which collection to search
  // Simple heuristic (can improve later)
  const collection = question.toLowerCase().includes("order")
    ? "work_orders"
    : "work_requests";

  // 2️⃣ Retrieve relevant CMMS records
  const records = await semanticSearch(question, collection);

  // 3️⃣ Build context for LLM
  const context = records
    .map((r, i) => `Record ${i + 1}: ${JSON.stringify(r)}`)
    .join("\n\n");

  // 4️⃣ Ask OpenAI to answer using CMMS data
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a CMMS assistant. Answer ONLY using the provided CMMS records. Be precise."
      },
      {
        role: "user",
        content: `
User Question:
${question}

Relevant CMMS Records:
${context}

Answer clearly in simple language.
        `
      }
    ]
  });

  return response.choices[0].message.content;
}
