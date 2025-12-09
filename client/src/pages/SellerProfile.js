import React, { useState, useEffect } from 'react';
import { FiBriefcase, FiMessageSquare, FiTrendingUp, FiEye, FiLogOut } from 'react-icons/fi';
import { useAuthStore } from '../store/authStore';
import client from '../api/client';

function SellerProfile() {
  const { user, logout } = useAuthStore();
  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [activeTab, setActiveTab] = useState('properties');
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalViews: 0,
    totalInquiries: 0,
    totalFavorites: 0
  });

  useEffect(() => {
    fetchSellerData();
  }, []);

  const fetchSellerData = async () => {
    try {
      const response = await client.get('/properties');
      setProperties(response.data);
      
      // Calculate stats
      const totalViews = response.data.reduce((sum, p) => sum + (p.views || 0), 0);
      const totalFavorites = response.data.reduce((sum, p) => sum + (p.favorites?.length || 0), 0);
      
      setStats({
        totalProperties: response.data.length,
        totalViews,
        totalInquiries: 0, // Will be populated from inquiries endpoint
        totalFavorites
      });
    } catch (error) {
      console.error('Error fetching seller data:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2">🏢 Seller Dashboard</h1>
              <p className="text-green-100">Welcome, {user?.name}!</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg transition font-semibold"
            >
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Properties</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{stats.totalProperties}</p>
              </div>
              <FiBriefcase size={40} className="text-blue-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Views</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{stats.totalViews}</p>
              </div>
              <FiEye size={40} className="text-green-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Inquiries Received</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">{stats.totalInquiries}</p>
              </div>
              <FiMessageSquare size={40} className="text-purple-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Favorites</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{stats.totalFavorites}</p>
              </div>
              <FiTrendingUp size={40} className="text-red-200" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
                <p className="text-gray-600 text-sm">{user?.email}</p>
                <p className="text-green-600 font-semibold mt-2">Seller</p>
              </div>

              <div className="space-y-3 border-t pt-6">
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold">
                  Edit Profile
                </button>
                <button className="w-full border-2 border-green-600 text-green-600 py-2 rounded-lg hover:bg-green-50 transition font-semibold">
                  Settings
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="flex border-b">
                <button
                  onClick={() => setActiveTab('properties')}
                  className={`flex-1 py-4 px-6 font-semibold transition ${
                    activeTab === 'properties'
                      ? 'border-b-2 border-green-600 text-green-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <FiBriefcase className="inline mr-2" /> My Properties ({properties.length})
                </button>
                <button
                  onClick={() => setActiveTab('inquiries')}
                  className={`flex-1 py-4 px-6 font-semibold transition ${
                    activeTab === 'inquiries'
                      ? 'border-b-2 border-green-600 text-green-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <FiMessageSquare className="inline mr-2" /> Inquiries ({inquiries.length})
                </button>
              </div>

              <div className="p-6">
                {/* Properties Tab */}
                {activeTab === 'properties' && (
                  <div>
                    {properties.length === 0 ? (
                      <div className="text-center py-12">
                        <FiBriefcase size={48} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-600 text-lg">No properties listed yet</p>
                        <p className="text-gray-500 text-sm mt-2">
                          Go to "My Properties" to create your first listing
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {properties.map(property => (
                          <div key={property._id} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-bold text-gray-800">{property.name}</h4>
                                <p className="text-gray-600 text-sm">{property.address}, {property.city}</p>
                                <div className="flex gap-4 mt-2 text-sm text-gray-600">
                                  <span>📍 {property.propertyType}</span>
                                  <span>👁️ {property.views || 0} views</span>
                                  <span>❤️ {property.favorites?.length || 0} favorites</span>
                                </div>
                              </div>
                              <div className="text-right">
                                {property.price && (
                                  <p className="text-lg font-bold text-green-600">
                                    ${property.price?.toLocaleString()}
                                  </p>
                                )}
                                <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold mt-2">
                                  Edit
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Inquiries Tab */}
                {activeTab === 'inquiries' && (
                  <div>
                    {inquiries.length === 0 ? (
                      <div className="text-center py-12">
                        <FiMessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-600 text-lg">No inquiries yet</p>
                        <p className="text-gray-500 text-sm mt-2">
                          Buyers will send inquiries when interested in your properties
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Inquiries will be displayed here */}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SellerProfile;
