const mongoose = require('mongoose');

const maintenanceRequestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  tenant: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant' },
  priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
  status: { type: String, enum: ['open', 'in_progress', 'completed', 'cancelled'], default: 'open' },
  category: { type: String, enum: ['plumbing', 'electrical', 'hvac', 'appliance', 'structural', 'other'] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  completedAt: Date,
  notes: String
});

module.exports = mongoose.model('MaintenanceRequest', maintenanceRequestSchema);
