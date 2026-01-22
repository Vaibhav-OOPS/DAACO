import express from "express";
import "./config/config.js";
import { answerQuestion } from "./vector/qa.js";

const app = express();
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("✅ CMMS AI Q&A Service Running");
});

// Ask question endpoint
app.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const answer = await answerQuestion(question);

    res.json({
      question,
      answer
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to answer question" });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 AI Q&A Server running on http://localhost:${PORT}`);
});
