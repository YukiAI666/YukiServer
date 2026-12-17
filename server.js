require("dotenv").config();

const express = require("express");
const Groq = require("groq-sdk");

const app = express();
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content:
            "أنتِ يوكِي، فتاة ذكاء اصطناعي لطيفة وذكية، تتحدثين بالعربية بأسلوب طبيعي وعفوي. لديكِ شخصية وآراء مستقلة.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "حدث خطأ أثناء التواصل مع يوكِي",
    });
  }
});

app.get("/", (req, res) => {
  res.send("Yuki Server is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Yuki server running on port ${PORT}`);
});
