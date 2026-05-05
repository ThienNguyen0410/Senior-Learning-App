const express = require('express');
const router = express.Router();
const practiceData = require('../data/practice.json');

// GET all practice questions
router.get('/questions', (req, res) => {
  try {
    res.json({
      success: true,
      data: practiceData,
      total: practiceData.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET question by ID
router.get('/questions/:id', (req, res) => {
  try {
    const question = practiceData.find(q => q.id === parseInt(req.params.id));
    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }
    res.json({
      success: true,
      data: question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// POST check answer
router.post('/questions/:id/check', (req, res) => {
  try {
    const questionId = parseInt(req.params.id);
    const { answer } = req.body;
    
    const question = practiceData.find(q => q.id === questionId);
    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    const isCorrect = answer === question.correctAnswer;
    res.json({
      success: true,
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.options[question.correctAnswer]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET next question
router.get('/questions/:id/next', (req, res) => {
  try {
    const currentId = parseInt(req.params.id);
    const currentIndex = practiceData.findIndex(q => q.id === currentId);
    
    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Current question not found'
      });
    }

    const nextIndex = (currentIndex + 1) % practiceData.length;
    res.json({
      success: true,
      data: practiceData[nextIndex],
      hasMore: nextIndex !== 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// POST submit practice (with all answers)
router.post('/submit', (req, res) => {
  try {
    const { answers } = req.body; // { questionId: answer, ... }
    
    let correctCount = 0;
    const results = [];

    Object.keys(answers).forEach(questionId => {
      const question = practiceData.find(q => q.id === parseInt(questionId));
      if (question) {
        const isCorrect = answers[questionId] === question.correctAnswer;
        if (isCorrect) correctCount++;
        results.push({
          questionId: parseInt(questionId),
          isCorrect,
          correctAnswer: question.correctAnswer
        });
      }
    });

    const percentage = Math.round((correctCount / Object.keys(answers).length) * 100);
    
    res.json({
      success: true,
      correctCount,
      totalQuestions: Object.keys(answers).length,
      percentage,
      results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
