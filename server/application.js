const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const quizRoutes = require("./routes/quiz.route");
const attemptRoutes = require("./routes/attempt.route");
const { protect } = require("./middlewares/auth.middleware");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


app.use(express.json());



app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/quiz", quizRoutes);
app.use("/quiz", attemptRoutes);

app.get("/secret", protect, (req, res) => {
  res.json({
    message: "Authorized access",
    user: req.user,
  });
});

module.exports = app;
