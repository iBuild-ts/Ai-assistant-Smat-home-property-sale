import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';
import { FiMessageSquare, FiUsers, FiTool, FiFileText, FiPlus, FiBriefcase, FiHeart, FiMapPin, FiBox, FiDroplet, FiDollarSign, FiImage, FiVideo, FiPhone, FiMail, FiAward, FiClock } from 'react-icons/fi';

function PropertyDetailEnhanced() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await client.get(`/properties/${id}`);
      setProperty(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching property:', error);
      setLoading(false);
    }
  };

  const handleSendInquiry = async () => {
    if (!inquiryMessage.trim()) {
      alert('Please enter your message');
      return;
    }
    
    try {
      // TODO: Send inquiry to backend
      alert('Inquiry sent successfully! The property owner will contact you soon.');
      setInquiryMessage('');
      setShowInquiryForm(false);
    } catch (error) {
      console.error('Error sending inquiry:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Property not found</p>
          <button
            onClick={() => navigate('/marketplace')}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Image Gallery */}
      <div className="relative h-96 bg-gray-200 overflow-hidden">
        {property.images && property.images.length > 0 ? (
          <img src={property.images[0]} alt={property.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-300">
            <FiImage size={64} className="text-gray-500" />
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-6 right-6 flex gap-2">
          {property.isHotSelling && (
            <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">🔥 Hot Selling</span>
          )}
          {property.specialOffer?.isActive && (
            <span className="bg-green-500 text-white px-4 py-2 rounded-full font-bold">
              Save {property.specialOffer.discountPercentage}%
            </span>
          )}
          {property.isAuction && (
            <span className="bg-orange-500 text-white px-4 py-2 rounded-full font-bold">Auction</span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className={`absolute top-6 left-6 p-3 rounded-full transition ${
            isFavorite ? 'bg-red-500 text-white' : 'bg-white text-red-500'
          }`}
        >
          <FiHeart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{property.name}</h1>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <FiMapPin size={20} />
                <span className="text-lg">{property.address}, {property.city}, {property.state} {property.zipCode}</span>
              </div>

              {/* Price Section */}
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 mb-6">
                {property.specialOffer?.isActive ? (
                  <div>
                    <p className="text-gray-600 text-sm mb-2">Special Offer Price</p>
                    <div className="flex items-center gap-4">
                      <span className="text-4xl font-bold text-green-600">
                        ${property.specialOffer.discountedPrice?.toLocaleString()}
                      </span>
                      <span className="text-2xl text-gray-500 line-through">
                        ${property.price?.toLocaleString()}
                      </span>
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full font-bold">
                        Save ${(property.price - property.specialOffer.discountedPrice)?.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-green-700 mt-2">{property.specialOffer.description}</p>
                  </div>
                ) : property.isAuction ? (
                  <div>
                    <p className="text-gray-600 text-sm mb-2">Current Auction Bid</p>
                    <p className="text-4xl font-bold text-orange-600">
                      ${property.auctionCurrentBid?.toLocaleString() || property.auctionStartPrice?.toLocaleString()}
                    </p>
                    {property.auctionEndDate && (
                      <p className="text-sm text-orange-700 mt-2">
                        Auction ends: {new Date(property.auctionEndDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-600 text-sm mb-2">Price</p>
                    <p className="text-4xl font-bold text-blue-600">${property.price?.toLocaleString()}</p>
                  </div>
                )}
              </div>

              {/* Property Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {property.bedrooms && (
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <FiBox size={24} className="mx-auto mb-2 text-blue-600" />
                    <p className="text-2xl font-bold text-gray-800">{property.bedrooms}</p>
                    <p className="text-sm text-gray-600">Bedrooms</p>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <FiDroplet size={24} className="mx-auto mb-2 text-blue-600" />
                    <p className="text-2xl font-bold text-gray-800">{property.bathrooms}</p>
                    <p className="text-sm text-gray-600">Bathrooms</p>
                  </div>
                )}
                {property.squareFeet && (
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-gray-800">{property.squareFeet}</p>
                    <p className="text-sm text-gray-600">Sq Ft</p>
                  </div>
                )}
                {property.yearBuilt && (
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-gray-800">{property.yearBuilt}</p>
                    <p className="text-sm text-gray-600">Year Built</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="flex border-b">
                {['overview', 'gallery', 'documents', 'auction'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 px-6 font-semibold transition ${
                      activeTab === tab
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">About This Property</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {property.description || 'No description available'}
                    </p>
                    
                    {property.amenities && property.amenities.length > 0 && (
                      <div>
                        <h4 className="text-lg font-bold text-gray-800 mb-4">Amenities</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {property.amenities.map((amenity, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                              {amenity}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Gallery Tab */}
                {activeTab === 'gallery' && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Photo Gallery</h3>
                    {property.images && property.images.length > 0 ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {property.images.map((img, idx) => (
                          <img
                            key={idx}
                            src={img}
                            alt={`Property ${idx + 1}`}
                            className="w-full h-48 object-cover rounded-lg hover:opacity-80 transition cursor-pointer"
                          />
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600">No images available</p>
                    )}

                    {property.videos && property.videos.length > 0 && (
                      <div className="mt-8">
                        <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                          <FiVideo /> Video Tour
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {property.videos.map((video, idx) => (
                            <video
                              key={idx}
                              controls
                              className="w-full h-48 bg-black rounded-lg"
                              src={video}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Documents Tab */}
                {activeTab === 'documents' && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Construction Plans & Documents</h3>
                    {property.constructionPlans && property.constructionPlans.length > 0 ? (
                      <div className="space-y-3">
                        {property.constructionPlans.map((doc, idx) => (
                          <a
                            key={idx}
                            href={doc}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                          >
                            <FiFileText className="text-blue-600" size={24} />
                            <div>
                              <p className="font-semibold text-gray-800">Construction Plan {idx + 1}</p>
                              <p className="text-sm text-gray-600">Click to view document</p>
                            </div>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600">No construction plans available</p>
                    )}
                  </div>
                )}

                {/* Auction Tab */}
                {activeTab === 'auction' && property.isAuction && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Auction Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm mb-1">Starting Price</p>
                        <p className="text-2xl font-bold text-gray-800">
                          ${property.auctionStartPrice?.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm mb-1">Current Bid</p>
                        <p className="text-2xl font-bold text-orange-600">
                          ${property.auctionCurrentBid?.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm mb-1">Total Bidders</p>
                        <p className="text-2xl font-bold text-gray-800">
                          {property.auctionBidders?.length || 0}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm mb-1">Auction Ends</p>
                        <p className="text-lg font-bold text-gray-800">
                          {property.auctionEndDate ? new Date(property.auctionEndDate).toLocaleDateString() : 'N/A'}
                        </p>
                      </div>
                    </div>
                    <button className="w-full mt-6 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 font-bold transition">
                      Place Bid
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Owner Contact Card */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Property Owner</h3>
              
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg mb-4">
                <p className="text-lg font-bold text-gray-800 mb-3">{property.ownerName || 'Property Owner'}</p>
                
                {property.ownerPhone && (
                  <div className="flex items-center gap-2 mb-3 text-gray-700">
                    <FiPhone size={18} className="text-blue-600" />
                    <a href={`tel:${property.ownerPhone}`} className="hover:text-blue-600">
                      {property.ownerPhone}
                    </a>
                  </div>
                )}
                
                {property.ownerEmail && (
                  <div className="flex items-center gap-2 text-gray-700">
                    <FiMail size={18} className="text-blue-600" />
                    <a href={`mailto:${property.ownerEmail}`} className="hover:text-blue-600">
                      {property.ownerEmail}
                    </a>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <button
                onClick={() => setShowInquiryForm(!showInquiryForm)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-bold transition mb-3 flex items-center justify-center gap-2"
              >
                <FiMessageSquare /> Send Inquiry
              </button>

              <button className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 font-bold transition">
                Schedule Viewing
              </button>

              {/* Inquiry Form */}
              {showInquiryForm && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-3">Send Message to Owner</h4>
                  <textarea
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Ask about the property, schedule a viewing, make an offer..."
                    className="w-full border border-gray-300 rounded-lg p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    rows="4"
                  />
                  <button
                    onClick={handleSendInquiry}
                    className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-bold transition"
                  >
                    Send Message
                  </button>
                </div>
              )}
            </div>

            {/* Property Stats */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Property Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-gray-600">Property Type</span>
                  <span className="font-semibold text-gray-800">{property.propertyType}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-gray-600">Status</span>
                  <span className="font-semibold text-green-600 capitalize">{property.status}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-gray-600">Views</span>
                  <span className="font-semibold text-gray-800">{property.views || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Favorites</span>
                  <span className="font-semibold text-gray-800">{property.favorites?.length || 0}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetailEnhanced;
