import { Router } from "express";
import { getChatReply } from "../services/openai.js";

const router = Router();

router.post("/", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Missing required field: "message".' });
  }

  if (typeof message !== "string") {
    return res.status(400).json({ error: '"message" must be a string.' });
  }

  if (message.trim().length === 0) {
    return res.status(400).json({ error: '"message" cannot be empty.' });
  }

  if (message.length > 4000) {
    return res.status(400).json({ error: '"message" must not exceed 4000 characters.' });
  }

  try {
    const reply = await getChatReply(message);
    return res.status(200).json({ reply });
  } catch (err) {
    console.error("Chat route error:", err.message);
    return res.status(500).json({
      error: err.message || "Failed to get a response from Cohere.",
    });
  }
});

export default router;
