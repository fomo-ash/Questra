import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0f0e] via-black to-[#001a10] text-[#e6fff3]">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-extrabold text-[#00ED64] text-glow">
          Questra
        </h1>

        <div className="space-x-4">
          <Link to="/login" className="btn-outline">
            Login
          </Link>
          <Link to="/register" className="btn-primary">
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center text-center mt-28 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-extrabold leading-tight"
        >
          Learn Smarter.
          <br />
          <span className="text-[#00ED64] text-glow">Quiz with AI.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-xl text-[#9FBFB3] max-w-2xl"
        >
          Generate AI-powered quizzes, attempt them instantly, and track your
          performance with detailed analytics.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex gap-6"
        >
          <Link to="/register" className="btn-primary text-lg">
            Start Free
          </Link>
          <Link to="/login" className="btn-outline text-lg">
            Login
          </Link>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="mt-32 px-10">
        <h3 className="text-4xl font-bold text-center mb-16">
          Why <span className="text-[#00ED64]">Questra</span>?
        </h3>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "AI Quiz Generation",
              desc: "Generate quizzes instantly using LLaMA-powered AI.",
            },
            {
              title: "Instant Evaluation",
              desc: "Attempt quizzes and get real-time scoring & accuracy.",
            },
            {
              title: "Deep Analytics",
              desc: "Track performance trends, averages, and strengths.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="glass-card p-8 rounded-xl hover:shadow-[0_0_20px_rgba(0,237,100,0.3)] transition"
            >
              <h4 className="text-xl font-semibold text-[#00ED64] text-glow mb-3">
                {f.title}
              </h4>
              <p className="text-[#9FBFB3]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-32 text-center mb-20">
        <h3 className="text-4xl font-bold mb-6">
          Ready to build smarter quizzes?
        </h3>
        <Link to="/register" className="btn-primary text-xl">
          Join Questra
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 border-t border-[#1f2a28] text-[#9FBFB3]">
        © {new Date().getFullYear()} Questra · AI Quiz Platform
      </footer>
    </div>
  );
}
