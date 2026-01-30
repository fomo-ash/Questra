import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    api.get("/quiz")
      .then(res => setQuizzes(res.data))
      .catch(console.error);
  }, []);

  const deleteQuiz = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this quiz?");
    if (!ok) return;

    try {
      await api.delete(`/quiz/${id}`);
      setQuizzes(prev => prev.filter(q => q._id !== id));
    } catch (err) {
      alert("Failed to delete quiz");
      console.error(err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen p-8 bg-[#0b0f0e] text-[#e6fff3]"
    >
      {/* HEADER */}
      <h1 className="text-3xl font-bold text-[#00ED64] text-glow mb-6">
        Dashboard
      </h1>

      {/* ACTION BAR */}
      <div className="flex gap-4 mb-10">
        <Link to="/generate" className="btn-primary">
          + Generate AI Quiz
        </Link>
      </div>

      {/* MY QUIZZES */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-[#00ED64]">
          My Quizzes
        </h2>

        {quizzes.length === 0 ? (
          <p className="text-[#9FBFB3]">No quizzes created yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {quizzes.map(q => (
              <motion.div
                key={q._id}
                whileHover={{ scale: 1.02 }}
                className="relative glass-card p-6 rounded-lg"
              >
                {/* ❌ DELETE BUTTON */}
                <button
                  onClick={() => deleteQuiz(q._id)}
                  className="absolute top-3 right-3 text-red-400 hover:text-red-600"
                  title="Delete quiz"
                >
                  ✕
                </button>

                <h3 className="text-lg font-semibold">{q.title}</h3>
                <p className="text-sm text-[#9FBFB3]">
                  {q.topic} · {q.difficulty}
                </p>

                <div className="mt-4 flex gap-4">
                  <Link
                    to={`/quiz/${q._id}`}
                    className="btn-outline text-sm"
                  >
                    Attempt
                  </Link>

                  <Link
                    to={`/quiz/${q._id}/analytics`}
                    className="btn-outline text-sm"
                  >
                    Analytics
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
