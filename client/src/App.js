/**
 * PropertyHub - AI-Powered Real Estate Management Platform
 * 
 * Developer: Horla Defi
 * Copyright © 2024 Horla Defi. All Rights Reserved.
 * Version: 3.0 - Production Ready
 * Last Updated: December 9, 2024
 * 
 * This is proprietary software. Unauthorized copying or distribution is prohibited.
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import PropertyDetailEnhanced from './pages/PropertyDetailEnhanced';
import Chat from './pages/Chat';
import Marketplace from './pages/Marketplace';
import BuyerProfile from './pages/BuyerProfile';
import SellerProfile from './pages/SellerProfile';

function App() {
  const { token } = useAuthStore();

  return (
    <Router>
      {token && <Navbar />}
      <Routes>
        <Route path="/" element={token ? <Dashboard /> : <Landing />} />
        <Route path="/login" element={token ? <Navigate to="/" /> : <Login />} />
        <Route path="/properties" element={token ? <Properties /> : <Navigate to="/" />} />
        <Route path="/property/:id" element={token ? <PropertyDetailEnhanced /> : <Navigate to="/" />} />
        <Route path="/marketplace" element={token ? <Marketplace /> : <Navigate to="/" />} />
        <Route path="/chat" element={token ? <Chat /> : <Navigate to="/" />} />
        <Route path="/buyer-profile" element={token ? <BuyerProfile /> : <Navigate to="/" />} />
        <Route path="/seller-profile" element={token ? <SellerProfile /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
