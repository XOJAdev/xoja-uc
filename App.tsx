
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Storefront from './views/Storefront';
import AdminLayout from './views/admin/AdminLayout';
import Dashboard from './views/admin/Dashboard';
import OrdersList from './views/admin/OrdersList';
import AdminLogin from './views/admin/AdminLogin';
import Checkout from './views/Checkout';
import Success from './views/Success';
import { AdminUser } from './types';

const App: React.FC = () => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  useEffect(() => {
    const savedAdmin = localStorage.getItem('pubg_admin');
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin));
    }
  }, []);

  const handleLogin = (user: AdminUser) => {
    setAdmin(user);
    localStorage.setItem('pubg_admin', JSON.stringify(user));
  };

  const handleLogout = () => {
    setAdmin(null);
    localStorage.removeItem('pubg_admin');
  };

  return (
    <HashRouter>
      <Routes>
        {/* Public Storefront */}
        <Route path="/" element={<Storefront />} />
        <Route path="/checkout/:packageId" element={<Checkout />} />
        <Route path="/success" element={<Success />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={admin ? <Navigate to="/admin" /> : <AdminLogin onLogin={handleLogin} />} />
        
        <Route path="/admin" element={admin ? <AdminLayout admin={admin} onLogout={handleLogout} /> : <Navigate to="/admin/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<OrdersList />} />
          <Route path="payments" element={<div className="p-8"><h1 className="text-2xl font-bold">Payment Logs</h1><p className="mt-4 text-gray-600">This section tracks raw API callbacks from Payme and Click.</p></div>} />
          <Route path="settings" element={<div className="p-8"><h1 className="text-2xl font-bold">Settings</h1><p className="mt-4 text-gray-600">Configure TG Bot, API Keys, and Package Prices.</p></div>} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
