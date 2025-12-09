import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLogOut, FiHome, FiBriefcase, FiMessageSquare } from 'react-icons/fi';
import { useAuthStore } from '../store/authStore';

function Navbar() {
  const { logout, user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            <FiBriefcase size={28} />
            PropMgmt AI
          </Link>
          <div className="flex gap-6">
            <Link to="/" className="flex items-center gap-2 hover:text-blue-200 transition">
              <FiHome size={20} />
              Dashboard
            </Link>
            <Link to="/properties" className="flex items-center gap-2 hover:text-blue-200 transition">
              <FiBriefcase size={20} />
              My Properties
            </Link>
            <Link to="/marketplace" className="flex items-center gap-2 hover:text-blue-200 transition">
              <FiBriefcase size={20} />
              Marketplace
            </Link>
            <Link to="/chat" className="flex items-center gap-2 hover:text-blue-200 transition">
              <FiMessageSquare size={20} />
              Chat
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm">{user?.name || 'User'}</span>
          <div className="flex gap-2">
            <Link to="/buyer-profile" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition text-sm font-semibold">
              👤 Buyer
            </Link>
            <Link to="/seller-profile" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition text-sm font-semibold">
              🏢 Seller
            </Link>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
          >
            <FiLogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
