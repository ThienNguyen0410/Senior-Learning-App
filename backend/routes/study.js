const express = require('express');
const router = express.Router();
const studyData = require('../data/study.json');

// GET all words for study
router.get('/words', (req, res) => {
  try {
    res.json({
      success: true,
      data: studyData,
      total: studyData.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET word by ID
router.get('/words/:id', (req, res) => {
  try {
    const word = studyData.find(w => w.id === parseInt(req.params.id));
    if (!word) {
      return res.status(404).json({
        success: false,
        message: 'Word not found'
      });
    }
    res.json({
      success: true,
      data: word
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET next word
router.get('/words/:id/next', (req, res) => {
  try {
    const currentId = parseInt(req.params.id);
    const currentIndex = studyData.findIndex(w => w.id === currentId);
    
    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Current word not found'
      });
    }

    const nextIndex = (currentIndex + 1) % studyData.length;
    res.json({
      success: true,
      data: studyData[nextIndex],
      hasMore: nextIndex !== 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET previous word
router.get('/words/:id/prev', (req, res) => {
  try {
    const currentId = parseInt(req.params.id);
    const currentIndex = studyData.findIndex(w => w.id === currentId);
    
    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Current word not found'
      });
    }

    const prevIndex = currentIndex === 0 ? studyData.length - 1 : currentIndex - 1;
    res.json({
      success: true,
      data: studyData[prevIndex],
      isFirst: currentIndex === 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
