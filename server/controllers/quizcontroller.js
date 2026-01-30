const Quiz = require("../models/quiz");
const { generateAIQuestions} = require('../services/ai.service')

exports.createQuiz = async (req, res) => {
  try {
    const { title, topic, questions, difficulty } = req.body;

    const quiz = await Quiz.create({
      title,
      topic,
      difficulty,
      questions,
      createdBy: req.user._id
    });

    res.status(201).json({
      message: "Quiz created successfully",
      quiz,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate("createdBy", "name email");
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    if (quiz.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this quiz" });
    }

    await quiz.deleteOne();
    res.json({ message: "Quiz deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.generateAIQuiz= async (req,res)=>{
  try {
    const { topic, count, difficulty}= req.body;

        const questions = await generateAIQuestions(topic, count);

    const quiz = await Quiz.create({
      title: `${topic} Quiz`,
      topic,
      difficulty,
      questions,
      createdBy: req.user._id
    });

    res.status(201).json({ message: "AI Quiz generated successfully", quiz});

  }

  catch(err){
     res.status(500).json({ message: err.message });
  }
}