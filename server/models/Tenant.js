const mongoose = require('mongoose');

const tenantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  unit: String,
  leaseStart: Date,
  leaseEnd: Date,
  status: { type: String, enum: ['active', 'inactive', 'pending'], default: 'active' },
  documents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Document' }],
  maintenanceRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MaintenanceRequest' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tenant', tenantSchema);
