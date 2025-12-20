const express = require('express')
const router= express.Router()
const {
  createQuiz,
  deleteQuiz,
  getAllQuizzes,
  getQuizById
} = require("../controllers/quizcontroller");



const { protect } = require("../middlewares/auth.middleware")

router.post("/create", protect, createQuiz)

router.delete("/:id", protect, deleteQuiz)

router.get("/", getAllQuizzes)

router.get("/:id", getQuizById)

module.exports= router;