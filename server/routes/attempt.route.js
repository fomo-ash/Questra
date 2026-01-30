const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth.middleware");
const { attemptQuiz, getQuizAnalytics,getMyAttempts} = require("../controllers/attemptcontroller");

router.post("/:id/attempt", protect, attemptQuiz);
router.get("/:id/analytics", protect, getQuizAnalytics);
router.get("/my", protect, getMyAttempts);

module.exports = router;
