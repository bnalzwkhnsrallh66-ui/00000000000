import { CohereClient } from "cohere-ai";

if (!process.env.COHERE_API_KEY) {
  console.error(
    "❌ ERROR: COHERE_API_KEY environment variable is not set.\n" +
    "   Please set it in your hosting provider's Environment Variables settings."
  );
  process.exit(1);
}

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

export async function getChatReply(userMessage) {
  if (!userMessage || typeof userMessage !== "string" || userMessage.trim() === "") {
    throw new Error("Message must be a non-empty string.");
  }

  try {
    const response = await cohere.chat({
      model: "command-r-plus",
      message: userMessage.trim(),
      preamble: "You are a helpful, friendly, and concise assistant. Answer clearly and directly.",
    });

    const reply = response.text;

    if (!reply) {
      throw new Error("Cohere returned an empty response.");
    }

    return reply;

  } catch (err) {
    if (err.status === 401) {
      throw new Error("Invalid Cohere API key. Please check your COHERE_API_KEY.");
    }
    if (err.status === 429) {
      throw new Error("Rate limit exceeded. Please try again later.");
    }
    if (err.status === 500) {
      throw new Error("Cohere server error. Please try again later.");
    }
    throw err;
  }
}
