import React, { useState } from 'react';
import { FiHeart, FiMessageSquare, FiMapPin, FiDollarSign, FiEdit2, FiLogOut } from 'react-icons/fi';
import { useAuthStore } from '../store/authStore';

function BuyerProfile() {
  const { user, logout } = useAuthStore();
  const [favorites, setFavorites] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [activeTab, setActiveTab] = useState('favorites');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2">👤 Buyer Profile</h1>
              <p className="text-blue-100">Welcome, {user?.name}!</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
                <p className="text-gray-600 text-sm">{user?.email}</p>
              </div>

              <div className="space-y-3 border-t pt-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{favorites.length}</p>
                  <p className="text-gray-600 text-sm">Favorites</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{inquiries.length}</p>
                  <p className="text-gray-600 text-sm">Inquiries Sent</p>
                </div>
              </div>

              <button className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
              <div className="flex border-b">
                <button
                  onClick={() => setActiveTab('favorites')}
                  className={`flex-1 py-4 px-6 font-semibold transition ${
                    activeTab === 'favorites'
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <FiHeart className="inline mr-2" /> Favorites ({favorites.length})
                </button>
                <button
                  onClick={() => setActiveTab('inquiries')}
                  className={`flex-1 py-4 px-6 font-semibold transition ${
                    activeTab === 'inquiries'
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <FiMessageSquare className="inline mr-2" /> Inquiries ({inquiries.length})
                </button>
              </div>

              <div className="p-6">
                {/* Favorites Tab */}
                {activeTab === 'favorites' && (
                  <div>
                    {favorites.length === 0 ? (
                      <div className="text-center py-12">
                        <FiHeart size={48} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-600 text-lg">No favorites yet</p>
                        <p className="text-gray-500 text-sm mt-2">
                          Browse the marketplace and click the heart icon to save properties
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Favorite properties will be displayed here */}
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
                        <p className="text-gray-600 text-lg">No inquiries sent yet</p>
                        <p className="text-gray-500 text-sm mt-2">
                          Visit property details and click "Send Inquiry" to contact sellers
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

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Favorites</p>
                    <p className="text-3xl font-bold text-blue-600 mt-2">{favorites.length}</p>
                  </div>
                  <FiHeart size={40} className="text-blue-200" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Inquiries Sent</p>
                    <p className="text-3xl font-bold text-green-600 mt-2">{inquiries.length}</p>
                  </div>
                  <FiMessageSquare size={40} className="text-green-200" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Member Since</p>
                    <p className="text-lg font-bold text-purple-600 mt-2">Dec 2024</p>
                  </div>
                  <div className="text-4xl">👤</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuyerProfile;
