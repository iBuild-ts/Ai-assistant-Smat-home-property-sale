const express = require('express');
const bot = require('../ai/conversationalBot');
const auth = require('../middleware/auth');

const router = express.Router();

// Store conversations in memory (use Redis in production)
const conversations = new Map();

// Chat endpoint
router.post('/', auth, async (req, res) => {
  try {
    const { message, propertyId, conversationId } = req.body;
    
    if (!propertyId) {
      return res.status(400).json({ error: 'propertyId is required' });
    }

    // Get or create conversation
    const convId = conversationId || `conv_${Date.now()}`;
    const conversation = conversations.get(convId) || [];
    
    // Add user message
    conversation.push({ role: 'user', content: message });

    // Get bot response
    const response = await bot.chat(message, propertyId, conversation);
    
    // Add bot response
    conversation.push({ role: 'assistant', content: response });
    
    // Store conversation (keep last 20 messages)
    conversations.set(convId, conversation.slice(-20));

    res.json({
      conversationId: convId,
      message: response,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get conversation history
router.get('/:conversationId', auth, (req, res) => {
  try {
    const conversation = conversations.get(req.params.conversationId) || [];
    res.json({ conversationId: req.params.conversationId, messages: conversation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
