import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Analytics() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get(`/quiz/${id}/analytics`)
      .then(res => setStats(res.data))
      .catch(console.error);
  }, [id]);

  if (!stats) return <p className="p-6">Loading analytics...</p>;

  return (
    <div className="min-h-screen bg-[#0b0f0e] text-[#e6fff3] p-8">
      <h1 className="text-3xl font-bold text-[#00ED64] mb-6">
        Quiz Analytics
      </h1>

      <div className="grid grid-cols-2 gap-6 max-w-xl">
        <Stat label="Total Attempts" value={stats.totalAttempts} />
        <Stat label="Average Score" value={stats.avgScore.toFixed(1)} />
        <Stat label="Highest Score" value={stats.highest} />
        <Stat label="Lowest Score" value={stats.lowest} />
      </div>

      <button
        onClick={() => navigate("/dashboard")}
        className="mt-8 btn-primary"
      >
        Back to Dashboard
      </button>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="glass-card p-4 rounded-lg">
      <p className="text-sm text-[#9FBFB3]">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
