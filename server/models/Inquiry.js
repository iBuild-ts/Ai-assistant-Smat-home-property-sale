const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  // Inquiry Details
  property: mongoose.Schema.Types.ObjectId,
  buyer: mongoose.Schema.Types.ObjectId,
  
  // Buyer Info
  buyerName: String,
  buyerEmail: String,
  buyerPhone: String,
  
  // Inquiry Content
  message: String,
  inquiryType: { type: String, enum: ['general', 'viewing', 'offer', 'negotiation'], default: 'general' },
  
  // Status
  status: { type: String, enum: ['new', 'viewed', 'responded', 'closed'], default: 'new' },
  
  // Responses
  responses: [{
    sender: mongoose.Schema.Types.ObjectId,
    senderType: { type: String, enum: ['seller', 'buyer'] },
    message: String,
    createdAt: { type: Date, default: Date.now }
  }],
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Inquiry', inquirySchema);
