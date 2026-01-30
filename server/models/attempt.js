const mongoose= require('mongoose')

const attemptSchema= new mongoose.Schema({
    quizId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Quiz",
        required: true
    },

    userId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
         required: true
    },

    score: {
        type: Number,
        required: true
    },

    answers: [
      {
        question: String,
        selected: String,
        correctAnswer: String,
        isCorrect: Boolean
      }
    ],
    timeTaken: Number,
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Attempt", attemptSchema);