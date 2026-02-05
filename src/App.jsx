import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Crossings from './pages/Crossings';
import Alerts from './pages/Alerts';
import Funding from './pages/Funding';
import Partners from './pages/Partners';
import VendorPerformance from './pages/VendorPerformance';
import IncidentReview from './pages/IncidentReview'; // New
import CrossingDetail from './pages/CrossingDetail';
import MainLayout from './components/Layout/MainLayout';

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* Protected Routes (Wrapped in Layout) */}
          <Route path="/" element={<MainLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="crossings" element={<Crossings />} />
            <Route path="crossings/:id" element={<CrossingDetail />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="funding" element={<Funding />} />
            <Route path="vendors" element={<VendorPerformance />} />
            <Route path="partners" element={<Partners />} />
            <Route path="incidents" element={<IncidentReview />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
