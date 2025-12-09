const express = require('express');
const Tenant = require('../models/Tenant');
const Property = require('../models/Property');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all tenants for a property
router.get('/property/:propertyId', auth, async (req, res) => {
  try {
    const tenants = await Tenant.find({ property: req.params.propertyId });
    res.json(tenants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single tenant
router.get('/:id', auth, async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id)
      .populate('documents')
      .populate('maintenanceRequests');
    res.json(tenant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create tenant
router.post('/', auth, async (req, res) => {
  try {
    const tenant = new Tenant(req.body);
    await tenant.save();
    
    // Add tenant to property
    await Property.findByIdAndUpdate(
      req.body.property,
      { $push: { tenants: tenant._id } }
    );
    
    res.status(201).json(tenant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update tenant
router.put('/:id', auth, async (req, res) => {
  try {
    const tenant = await Tenant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(tenant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete tenant
router.delete('/:id', auth, async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id);
    await Property.findByIdAndUpdate(
      tenant.property,
      { $pull: { tenants: tenant._id } }
    );
    await Tenant.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tenant deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
