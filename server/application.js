const express = require("express");

const healthRoutes= require("./routes/health.routes")
const authRoutes= require("./routes/auth.routes")
const { protect }= require('./middlewares/auth.middleware')
const quizRoutes= require('./routes/quiz.route')
const app = express();
app.use(express.json())

app.get("/secret", protect, (req, res) => {
  res.json({
    message: "Authorized access",
    user: req.user
  });
});

app.use("/health", healthRoutes);
app.use("/auth", authRoutes)

app.use("/quiz",quizRoutes)

console.log("Auth routes loaded:", typeof authRoutes);

module.exports = app;
