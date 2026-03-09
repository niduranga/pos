import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './features/dashboard/Dashboard';
import Inventory from './features/inventory/Inventory';
import Sales from './features/sales/Sales';
import CRM from './features/crm/CRM';
import Settings from './features/settings/Settings';
import Login from './components/auth/Login';
import { useSelector } from 'react-redux';

function App() {
  const { token, user } = useSelector((state) => state.auth);
  const isAuthenticated = !!token;

  console.log('App State:', { isAuthenticated, user: user?.email });

  return (
    <Router>
      <div className="flex h-screen bg-background overflow-hidden relative">
        {/* Anti-Gravity glowing background elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] pointer-events-none"></div>

        {isAuthenticated && <Sidebar />}

        <div className="flex flex-col flex-1 overflow-auto relative z-10 transition-all duration-500">
          {isAuthenticated && <Header />}
          <main className="p-4 md:p-8 flex-1">
            <Routes>
              <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/inventory" element={isAuthenticated ? <Inventory /> : <Navigate to="/login" />} />
              <Route path="/sales" element={isAuthenticated ? <Sales /> : <Navigate to="/login" />} />
              <Route path="/crm" element={isAuthenticated ? <CRM /> : <Navigate to="/login" />} />
              <Route path="/settings" element={isAuthenticated ? <Settings /> : <Navigate to="/login" />} />
              <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
