const express = require('express');
const router = express.Router();
const testData = require('../data/test.json');

// GET all test questions
router.get('/questions', (req, res) => {
  try {
    res.json({
      success: true,
      data: testData,
      total: testData.length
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
    const question = testData.find(q => q.id === parseInt(req.params.id));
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
    
    const question = testData.find(q => q.id === questionId);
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
      correctText: question.options[question.correctAnswer]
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
    const currentIndex = testData.findIndex(q => q.id === currentId);
    
    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Current question not found'
      });
    }

    const nextIndex = (currentIndex + 1) % testData.length;
    res.json({
      success: true,
      data: testData[nextIndex],
      hasMore: nextIndex !== 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET previous question
router.get('/questions/:id/prev', (req, res) => {
  try {
    const currentId = parseInt(req.params.id);
    const currentIndex = testData.findIndex(q => q.id === currentId);
    
    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Current question not found'
      });
    }

    const prevIndex = currentIndex === 0 ? testData.length - 1 : currentIndex - 1;
    res.json({
      success: true,
      data: testData[prevIndex],
      isFirst: currentIndex === 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// POST submit test (with all answers)
router.post('/submit', (req, res) => {
  try {
    const { answers } = req.body; // { questionId: answer, ... }
    
    let correctCount = 0;
    const results = [];

    Object.keys(answers).forEach(questionId => {
      const question = testData.find(q => q.id === parseInt(questionId));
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

    const totalQuestions = Object.keys(answers).length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    
    res.json({
      success: true,
      correctCount,
      totalQuestions,
      percentage,
      results,
      status: percentage >= 80 ? 'pass' : 'fail'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
