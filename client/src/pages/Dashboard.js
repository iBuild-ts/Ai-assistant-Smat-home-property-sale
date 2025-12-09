import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { FiBriefcase, FiUsers, FiTool, FiMessageSquare } from 'react-icons/fi';

function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [stats, setStats] = useState({ properties: 0, tenants: 0, maintenance: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await client.get('/properties');
      setProperties(response.data);
      
      let totalTenants = 0;
      response.data.forEach(prop => {
        totalTenants += prop.tenants?.length || 0;
      });

      setStats({
        properties: response.data.length,
        tenants: totalTenants,
        maintenance: 0
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Properties</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.properties}</p>
              </div>
              <FiBriefcase size={40} className="text-blue-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Active Tenants</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.tenants}</p>
              </div>
              <FiUsers size={40} className="text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Maintenance Requests</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.maintenance}</p>
              </div>
              <FiTool size={40} className="text-orange-600 opacity-20" />
            </div>
          </div>
        </div>

        {/* Properties List */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Properties</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Loading properties...</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No properties yet</p>
              <Link to="/properties" className="text-blue-600 hover:underline font-semibold">
                Create your first property
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map(property => (
                <Link
                  key={property._id}
                  to={`/properties/${property._id}`}
                  className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 hover:shadow-lg transition cursor-pointer border border-blue-200"
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{property.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{property.address}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">
                      <strong>{property.tenants?.length || 0}</strong> tenants
                    </span>
                    <span className="text-gray-700">
                      <strong>{property.units || 0}</strong> units
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
