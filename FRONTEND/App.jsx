import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RechargeProvider } from './context/RechargeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Plans } from './pages/Plans';
import { Login } from './pages/Login';
import { Payment } from './pages/Payment';
import { Dashboard } from './pages/Dashboard';
import { Chatbot } from './components/Chatbot';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <RechargeProvider>
          <div className="flex flex-col min-h-screen font-sans bg-slate-50 text-slate-900">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/plans" element={<Plans />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <Chatbot />
          </div>
        </RechargeProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
