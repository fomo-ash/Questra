const express = require('express')
const router= express.Router()
const {
  createQuiz,
  deleteQuiz,
  getAllQuizzes,
  getQuizById, generateAIQuiz
} = require("../controllers/quizcontroller");



const { protect } = require("../middlewares/auth.middleware")

router.post("/create", protect, createQuiz)

router.delete("/:id", protect, deleteQuiz)

router.get("/", getAllQuizzes)

router.get("/:id", getQuizById)

router.post("/generate-ai", protect, generateAIQuiz)
module.exports= router;