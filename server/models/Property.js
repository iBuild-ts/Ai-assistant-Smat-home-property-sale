const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  // Basic Info
  name: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  propertyType: String, // apartment, house, commercial, land
  units: Number,
  
  // Owner Info
  owner: mongoose.Schema.Types.ObjectId,
  ownerName: String,
  ownerEmail: String,
  ownerPhone: String,
  
  // Media
  images: [String], // Array of image URLs
  videos: [String], // Array of video URLs
  constructionPlans: [String], // Array of document URLs
  
  // Pricing & Offers
  price: Number,
  specialOffer: {
    isActive: Boolean,
    discountPercentage: Number,
    discountedPrice: Number,
    offerEndDate: Date,
    description: String
  },
  
  // Auction Info
  isAuction: Boolean,
  auctionStartPrice: Number,
  auctionCurrentBid: Number,
  auctionEndDate: Date,
  auctionBidders: [mongoose.Schema.Types.ObjectId],
  
  // Market Status
  isHotSelling: Boolean,
  views: { type: Number, default: 0 },
  favorites: [mongoose.Schema.Types.ObjectId], // Users who favorited
  
  // Property Details
  bedrooms: Number,
  bathrooms: Number,
  squareFeet: Number,
  yearBuilt: Number,
  description: String,
  amenities: [String],
  
  // Relations
  tenants: [mongoose.Schema.Types.ObjectId],
  documents: [mongoose.Schema.Types.ObjectId],
  maintenanceRequests: [mongoose.Schema.Types.ObjectId],
  inquiries: [mongoose.Schema.Types.ObjectId], // Buyer inquiries
  
  // Status
  status: { type: String, enum: ['available', 'sold', 'rented', 'auction'], default: 'available' },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', propertySchema);
