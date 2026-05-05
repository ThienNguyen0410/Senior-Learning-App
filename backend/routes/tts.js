const express = require('express');
const router = express.Router();
const gtts = require('google-tts-api');

// GET text-to-speech audio
router.get('/speak/:text', async (req, res) => {
  try {
    const text = decodeURIComponent(req.params.text);
    
    // Generate audio URL from Google TTS
    const url = gtts.getAudioUrl(text, {
      lang: 'en',
      slow: false,
      host: 'https://translate.google.com',
    });

    // Redirect to the audio URL
    res.redirect(url);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
