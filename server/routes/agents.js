const express = require('express');
const agent = require('../ai/agents');
const auth = require('../middleware/auth');

const router = express.Router();

// Execute agent task
router.post('/execute', auth, async (req, res) => {
  try {
    const { task, propertyId } = req.body;
    
    if (!task || !propertyId) {
      return res.status(400).json({ error: 'task and propertyId are required' });
    }

    const result = await agent.executeTask(task, propertyId);
    
    res.json({
      task,
      result,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Agent execution error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
