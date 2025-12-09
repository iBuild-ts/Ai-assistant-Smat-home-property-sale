const express = require('express');
const mockDb = require('../db/mockDb');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all properties
router.get('/', auth, async (req, res) => {
  try {
    const properties = await mockDb.findPropertiesByOwner(req.userId);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single property
router.get('/:id', auth, async (req, res) => {
  try {
    const property = await mockDb.findPropertyById(req.params.id);
    if (!property) return res.status(404).json({ error: 'Property not found' });
    
    // Populate tenants and documents
    if (property.tenants) {
      property.tenants = property.tenants.map(tid => 
        mockDb.findTenantById(tid)
      ).filter(t => t);
    }
    if (property.documents) {
      property.documents = property.documents.map(did => 
        mockDb.findDocumentById(did)
      ).filter(d => d);
    }
    
    res.json(property);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create property
router.post('/', auth, async (req, res) => {
  try {
    const property = await mockDb.createProperty({
      ...req.body,
      owner: req.userId
    });
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update property
router.put('/:id', auth, async (req, res) => {
  try {
    const property = await mockDb.updateProperty(req.params.id, req.body);
    if (!property) return res.status(404).json({ error: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete property
router.delete('/:id', auth, async (req, res) => {
  try {
    const deleted = await mockDb.deleteProperty(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Property not found' });
    res.json({ message: 'Property deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
