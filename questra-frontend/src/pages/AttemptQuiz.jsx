import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function AttemptQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    api.get(`/quiz/${id}`)
      .then(res => {
        setQuiz(res.data);
        setAnswers(Array(res.data.questions.length).fill(""));
      })
      .catch(console.error);
  }, [id]);

  const submitQuiz = async () => {
    try {
      // ✅ FIXED URL HERE
      const res = await api.post(`/quiz/${id}/attempt`, {
        answers,
      });

      alert(
        `Score: ${res.data.score} / ${quiz.questions.length}\nAccuracy: ${res.data.accuracy}%`
      );

      navigate("/dashboard");
    } catch (err) {
      console.error("SUBMIT ERROR:", err.response || err);
      alert(err.response?.data?.message || "Submission failed");
    }
  };

  if (!quiz) return <p>Loading...</p>;

  return (
    <div className="p-6 min-h-screen bg-[#0b0f0e] text-[#e6fff3]">
      <h1 className="text-2xl font-bold mb-6 text-[#00ED64] text-glow">
        {quiz.title}
      </h1>

      {quiz.questions.map((q, index) => (
        <div key={index} className="mb-6 glass-card p-4 rounded-lg">
          <p className="font-semibold mb-2">{q.question}</p>

          {q.options.map(opt => (
            <label key={opt} className="block text-sm cursor-pointer">
              <input
                type="radio"
                name={`q-${index}`}
                className="mr-2"
                onChange={() => {
                  const copy = [...answers];
                  copy[index] = opt;
                  setAnswers(copy);
                }}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button onClick={submitQuiz} className="btn-primary mt-4">
        Submit Quiz
      </button>
    </div>
  );
}
