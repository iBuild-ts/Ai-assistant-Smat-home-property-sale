import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import client from '../api/client';
import { FiMessageSquare, FiUsers, FiTool, FiFileText, FiPlus, FiBriefcase } from 'react-icons/fi';

function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await client.get(`/properties/${id}`);
      setProperty(response.data);
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">Loading...</div>;
  }

  if (!property) {
    return <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">Property not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{property.name}</h1>
          <p className="text-gray-600 mb-6">{property.address}, {property.city}, {property.state} {property.zipCode}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Property Type</p>
              <p className="text-xl font-bold text-gray-800 capitalize">{property.propertyType}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Units</p>
              <p className="text-xl font-bold text-gray-800">{property.units}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Active Tenants</p>
              <p className="text-xl font-bold text-gray-800">{property.tenants?.length || 0}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Documents</p>
              <p className="text-xl font-bold text-gray-800">{property.documents?.length || 0}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'overview'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <FiFileText size={20} />
                Overview
              </div>
            </button>
            <button
              onClick={() => setActiveTab('tenants')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'tenants'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <FiUsers size={20} />
                Tenants
              </div>
            </button>
            <button
              onClick={() => setActiveTab('maintenance')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'maintenance'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <FiTool size={20} />
                Maintenance
              </div>
            </button>
            <button
              onClick={() => navigate(`/chat/${id}`)}
              className="flex-1 py-4 px-6 font-semibold text-gray-600 hover:text-gray-800 transition flex items-center justify-center gap-2"
            >
              <FiMessageSquare size={20} />
              AI Chat
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Property Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Property Details</h3>
                    <div className="space-y-3">
                      <p><span className="font-semibold text-gray-700">Address:</span> {property.address}</p>
                      <p><span className="font-semibold text-gray-700">City:</span> {property.city}</p>
                      <p><span className="font-semibold text-gray-700">State:</span> {property.state}</p>
                      <p><span className="font-semibold text-gray-700">Zip Code:</span> {property.zipCode}</p>
                      <p><span className="font-semibold text-gray-700">Type:</span> {property.propertyType}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
                    <div className="space-y-3">
                      <p><span className="font-semibold text-gray-700">Total Units:</span> {property.units}</p>
                      <p><span className="font-semibold text-gray-700">Occupied Units:</span> {property.tenants?.length || 0}</p>
                      <p><span className="font-semibold text-gray-700">Vacancy Rate:</span> {property.units > 0 ? Math.round(((property.units - (property.tenants?.length || 0)) / property.units) * 100) : 0}%</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tenants' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Tenants</h2>
                  <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                    <FiPlus size={20} />
                    Add Tenant
                  </button>
                </div>
                {property.tenants && property.tenants.length > 0 ? (
                  <div className="space-y-4">
                    {property.tenants.map(tenant => (
                      <div key={tenant._id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h3 className="font-semibold text-gray-800">{tenant.name}</h3>
                        <p className="text-gray-600 text-sm">{tenant.email}</p>
                        <p className="text-gray-600 text-sm">Unit: {tenant.unit}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No tenants yet</p>
                )}
              </div>
            )}

            {activeTab === 'maintenance' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Maintenance Requests</h2>
                <p className="text-gray-500">No maintenance requests yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;
