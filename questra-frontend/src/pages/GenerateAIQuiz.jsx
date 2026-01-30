import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function GenerateAIQuiz() {
  const [topic, setTopic] = useState("");
  const [count, setCount] = useState(5);
  const [difficulty, setDifficulty] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const generateQuiz = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic");
      return;
    }

    try {
      setError("");
      setLoading(true);

      const res = await api.post("/quiz/generate-ai", {
        topic,
        count,
        difficulty,
      });

      console.log("AI QUIZ:", res.data);

      // 🔥 redirect to attempt page
      navigate(`/quiz/${res.data.quiz._id}`);
    } catch (err) {
      console.error(err);
      setError("Failed to generate AI quiz");
    } finally {
      // 👈 IMPORTANT: always stop loading
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f0e] text-[#e6fff3] px-4">
      <div className="w-full max-w-md bg-[#111816] border border-[#1f2e2a] rounded-xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-[#00ED64] mb-6 text-center">
          Generate AI Quiz
        </h2>

        {/* Topic */}
        <label className="text-sm text-[#9FBFB3]">Topic</label>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. JavaScript, Cricket, React"
          className="w-full mt-1 mb-4 p-2 rounded bg-[#0b0f0e] border border-[#243632] focus:outline-none focus:border-[#00ED64]"
        />

        {/* Difficulty */}
        <label className="text-sm text-[#9FBFB3]">Difficulty</label>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="w-full mt-1 mb-4 p-2 rounded bg-[#0b0f0e] border border-[#243632]"
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        {/* Count */}
        <label className="text-sm text-[#9FBFB3]">
          Number of Questions
        </label>
        <input
          type="number"
          min={1}
          max={20}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          className="w-full mt-1 mb-4 p-2 rounded bg-[#0b0f0e] border border-[#243632]"
        />

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm mb-3">{error}</p>
        )}

        {/* Button */}
        <button
          onClick={generateQuiz}
          disabled={loading}
          className={`w-full py-2 rounded font-semibold transition ${
            loading
              ? "bg-[#2b3d38] cursor-not-allowed"
              : "bg-[#00ED64] text-black hover:bg-[#00c853]"
          }`}
        >
          {loading ? "Generating quiz..." : "Generate Quiz"}
        </button>
      </div>
    </div>
  );
}
