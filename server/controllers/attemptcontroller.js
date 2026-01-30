const Attempt = require('../models/attempt');
const Quiz = require('../models/quiz');

exports.attemptQuiz = async (req, res) => {
  const { answers } = req.body;
  const quizId = req.params.id;

  try {
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    let score = 0;

    const evaluated = quiz.questions.map((q, index) => {
      const selected = answers[index];
      const isCorrect = selected === q.correctAnswer;

      if (isCorrect) score++;

      return {
        question: q.question,
        selected,
        correctAnswer: q.correctAnswer,
        isCorrect
      };
    });

    const attempt = await Attempt.create({
      quizId,
      userId: req.user._id,
      score,
      answers: evaluated
    });

    res.status(201).json({
      message: "Evaluation successful",
      score,
      total: quiz.questions.length,
      accuracy: (score / quiz.questions.length) * 100,
      attempt
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.getQuizAnalytics = async (req, res) => {
  try {
    const quizId = req.params.id;

    const attempts = await Attempt.find({ quizId });

    if (attempts.length === 0)
      return res.json({ message: "No attempts yet" });

    const totalAttempts = attempts.length;

    const avgScore =
      attempts.reduce((sum, a) => sum + a.score, 0) / totalAttempts;

    const highest = Math.max(...attempts.map(a => a.score));
    const lowest = Math.min(...attempts.map(a => a.score));

    res.json({
      quizId,
      totalAttempts,
      avgScore,
      highest,
      lowest
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyAttempts = async (req, res) => {

  try{
     const attempts = await Attempt.find({ userId: req.user._id })
      .populate("quizId", "title difficulty")
      .sort({ createdAt: -1 });

    res.json(attempts);
  }

  catch(err){
    res.status(500).json({ message: err.message });
  }
}