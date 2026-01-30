const { Ollama } = require("ollama");
const ollama = new Ollama();

async function generateAIQuestions(topic, count) {
  const prompt = `
Generate ${count} MCQs about ${topic}.
Return ONLY a JSON array.
NO explanations.
NO intro like "Here are questions".
NO backticks.
NO extra text.

Format example:
[
  {
    "question": "",
    "options": ["", "", "", ""],
    "correctAnswer": ""
  }
]
`;

  const response = await ollama.generate({
    model: "llama3",
    prompt
  });

  const raw = response.response.trim();
  const jsonStart = raw.indexOf("[");
  const jsonEnd = raw.lastIndexOf("]") + 1;
  const onlyJson = raw.slice(jsonStart, jsonEnd);

  return JSON.parse(onlyJson);
}

module.exports = { generateAIQuestions };
