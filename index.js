import "dotenv/config";
import Groq from "groq-sdk";

async function main() {
  const client = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  const response = await client.chat.completions.create({
    messages: [
      {
        role: "user",
        content: "Say hello!",
      },
    ],
    model: "llama-3.3-70b-versatile",
  });

  console.log(response.choices[0].message.content);
}

main();