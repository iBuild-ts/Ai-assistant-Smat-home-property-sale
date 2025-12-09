import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { FiHeart, FiMapPin, FiBox, FiDroplet, FiDollarSign, FiTrendingUp, FiAward, FiClock } from 'react-icons/fi';

function Marketplace() {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    propertyType: '',
    priceMin: '',
    priceMax: '',
    bedrooms: '',
    searchTerm: ''
  });
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, properties]);

  const fetchProperties = async () => {
    try {
      const response = await client.get('/properties');
      setProperties(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = properties;

    if (filters.searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        p.address.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    if (filters.propertyType) {
      filtered = filtered.filter(p => p.propertyType === filters.propertyType);
    }

    if (filters.priceMin) {
      filtered = filtered.filter(p => p.price >= parseInt(filters.priceMin));
    }

    if (filters.priceMax) {
      filtered = filtered.filter(p => p.price <= parseInt(filters.priceMax));
    }

    if (filters.bedrooms) {
      filtered = filtered.filter(p => p.bedrooms === parseInt(filters.bedrooms));
    }

    setFilteredProperties(filtered);
  };

  const toggleFavorite = (propertyId) => {
    if (favorites.includes(propertyId)) {
      setFavorites(favorites.filter(id => id !== propertyId));
    } else {
      setFavorites([...favorites, propertyId]);
    }
  };

  const hotSellingProperties = filteredProperties.filter(p => p.isHotSelling);
  const specialOfferProperties = filteredProperties.filter(p => p.specialOffer?.isActive);
  const auctionProperties = filteredProperties.filter(p => p.isAuction);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Property Marketplace</h1>
          <p className="text-blue-100">Find your perfect property from our curated listings</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search & Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Search properties..."
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={filters.searchTerm}
              onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
            />
            <select
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={filters.propertyType}
              onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
            >
              <option value="">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land</option>
            </select>
            <input
              type="number"
              placeholder="Min Price"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={filters.priceMin}
              onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
            />
            <input
              type="number"
              placeholder="Max Price"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={filters.priceMax}
              onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
            />
            <select
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={filters.bedrooms}
              onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
            >
              <option value="">All Bedrooms</option>
              <option value="1">1 Bedroom</option>
              <option value="2">2 Bedrooms</option>
              <option value="3">3 Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
            </select>
          </div>
        </div>

        {/* Hot Selling Properties */}
        {hotSellingProperties.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <FiTrendingUp className="text-red-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">🔥 Hot Selling Properties</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hotSellingProperties.map(property => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  isFavorite={favorites.includes(property._id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </div>
        )}

        {/* Special Offers */}
        {specialOfferProperties.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <FiAward className="text-green-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">💰 Special Offers</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {specialOfferProperties.map(property => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  isFavorite={favorites.includes(property._id)}
                  onToggleFavorite={toggleFavorite}
                  showOffer={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* Auction Properties */}
        {auctionProperties.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <FiClock className="text-orange-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">⏱️ Auction Properties</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {auctionProperties.map(property => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  isFavorite={favorites.includes(property._id)}
                  onToggleFavorite={toggleFavorite}
                  showAuction={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Properties */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">All Properties ({filteredProperties.length})</h2>
          {filteredProperties.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <p className="text-gray-600 text-lg">No properties found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredProperties.map(property => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  isFavorite={favorites.includes(property._id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PropertyCard({ property, isFavorite, onToggleFavorite, showOffer, showAuction }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition transform hover:scale-105">
      {/* Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {property.images && property.images.length > 0 ? (
          <img src={property.images[0]} alt={property.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-300">
            <span className="text-gray-500">No image</span>
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-4 right-4 flex gap-2">
          {property.isHotSelling && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">🔥 Hot</span>
          )}
          {showOffer && property.specialOffer?.isActive && (
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              -{property.specialOffer.discountPercentage}%
            </span>
          )}
          {showAuction && property.isAuction && (
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">Auction</span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => onToggleFavorite(property._id)}
          className={`absolute top-4 left-4 p-2 rounded-full transition ${
            isFavorite ? 'bg-red-500 text-white' : 'bg-white text-red-500'
          }`}
        >
          <FiHeart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{property.name}</h3>
        
        <div className="flex items-center gap-1 text-gray-600 mb-3">
          <FiMapPin size={16} />
          <span className="text-sm">{property.city}, {property.state}</span>
        </div>

        {/* Property Details */}
        <div className="grid grid-cols-3 gap-2 mb-4 text-sm text-gray-600">
          {property.bedrooms && (
            <div className="flex items-center gap-1">
              <FiBox size={16} />
              <span>{property.bedrooms} Bed</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1">
              <FiDroplet size={16} />
              <span>{property.bathrooms} Bath</span>
            </div>
          )}
          {property.squareFeet && (
            <div className="text-xs">
              <span>{property.squareFeet} sqft</span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="mb-4">
          {showOffer && property.specialOffer?.isActive ? (
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-green-600">
                  ${property.specialOffer.discountedPrice?.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ${property.price?.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-green-600 mt-1">{property.specialOffer.description}</p>
            </div>
          ) : showAuction && property.isAuction ? (
            <div>
              <p className="text-sm text-gray-600">Current Bid</p>
              <p className="text-2xl font-bold text-orange-600">
                ${property.auctionCurrentBid?.toLocaleString() || property.auctionStartPrice?.toLocaleString()}
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <FiDollarSign className="text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">
                {property.price?.toLocaleString()}
              </span>
            </div>
          )}
        </div>

        {/* Owner Contact */}
        <div className="bg-gray-50 p-3 rounded-lg mb-4 text-sm">
          <p className="font-semibold text-gray-800">{property.ownerName || 'Property Owner'}</p>
          <p className="text-gray-600">{property.ownerPhone || 'Contact available'}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Link
            to={`/property/${property._id}`}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-center text-sm font-semibold"
          >
            View Details
          </Link>
          <button className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition text-sm font-semibold">
            Inquire
          </button>
        </div>
      </div>
    </div>
  );
}

export default Marketplace;
