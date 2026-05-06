const express = require('express');
const router = express.Router();

const studyRoutes = require('./study');
const practiceRoutes = require('./practice');
const testRoutes = require('./test');

// Mount routes
router.use('/study', studyRoutes);
router.use('/practice', practiceRoutes);
router.use('/test', testRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is running'
  });
});

module.exports = router;
