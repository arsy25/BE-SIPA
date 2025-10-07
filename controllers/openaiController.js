const OpenAI = require('openai').default;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-****',
});

exports.askOpenAI = async (req, res) => {
  let { prompt } = req.body;

  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  // Jika prompt berupa objek, serialize jadi string
  if (typeof prompt === "object") {
    prompt = JSON.stringify(prompt);
  }

  try {
    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      input: prompt,
      store: true,
    });

    res.json({ answer: response.output_text });

  } catch (error) {
    console.error("OpenAI API error:", error);
    res.status(500).json({ error: "Failed to process your request", details: error.message });
  }
};

