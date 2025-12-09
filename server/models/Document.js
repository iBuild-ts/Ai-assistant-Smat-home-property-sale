const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['lease', 'maintenance', 'inspection', 'policy', 'other'], default: 'other' },
  content: String,
  fileUrl: String,
  property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  tenant: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant' },
  vectorId: String, // For RAG/vector DB
  embedding: [Number], // Vector embedding
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Document', documentSchema);
