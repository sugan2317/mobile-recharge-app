import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecharge } from '../context/RechargeContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { OPERATORS, CIRCLES } from '../constants';
import { API_BASE } from '../constants';
import { Smartphone, MapPin, Zap, Shield, Gift } from 'lucide-react';
import { Plan } from '../types';
import { useState } from 'react';

export const Home = () => {
  const navigate = useNavigate();
  const { state, setMobile, setOperator, setCircle, reset } = useRecharge();
  const [error, setError] = useState('');

  // Reset flow when landing on home to start fresh
  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state.mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!state.operator) {
        setError('Please select an operator');
        return;
    }
    setError('');
    navigate('/plans');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      {/* Hero Section (blue gradient) */}
      <div className="bg-gradient-to-br from-blue-800 via-blue-600 to-blue-500 pb-32 pt-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Recharge in Seconds
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
            The fastest, most secure way to recharge your mobile. Unbeatable offers and smooth payments.
          </p>
        </div>
      </div>

      {/* Main Recharge Card - Overlapping Hero */}
      <div className="max-w-4xl mx-auto px-4 -mt-20">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            
            <div className="lg:col-span-2">
               <div className="relative">
                 <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Mobile Number</label>
                 <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-400 font-medium">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      className={`w-full pl-12 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-lg font-medium tracking-wide ${error ? 'border-red-300' : 'border-gray-200'}`}
                      placeholder="Enter mobile number"
                      value={state.mobile}
                      onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          setMobile(val);
                          setError('');
                      }}
                    />
                 </div>
               </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Operator</label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-3 text-gray-400" size={18} />
                <select
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white appearance-none cursor-pointer"
                  value={state.operator?.id || ''}
                  onChange={(e) => setOperator(e.target.value)}
                >
                  <option value="" disabled>Select Operator</option>
                  {OPERATORS.map(op => (
                    <option key={op.id} value={op.id}>{op.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Circle</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                <select
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white appearance-none cursor-pointer"
                  value={state.circle?.id || ''}
                  onChange={(e) => setCircle(e.target.value)}
                >
                  <option value="" disabled>Select Circle</option>
                  {CIRCLES.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-4 mt-2">
                <Button 
                    type="submit" 
                    fullWidth 
                    size="lg" 
                    disabled={state.mobile.length !== 10}
                    className="shadow-lg shadow-primary-500/30"
                >
                    View Plans
                </Button>
                {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
            </div>
          </form>
        </div>
      </div>

      {/* Feature Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">Why Choose SwiftCharge?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Dynamic: show top 3 plans from backend as highlights */}
              {/** We'll fetch plans in effect below and show placeholders if empty */}
              <PlansPreview />
            </div>
      </div>
    </div>
  );
};

    const PlansPreview = () => {
      const [plans, setPlans] = useState<Plan[]>([]);

      React.useEffect(() => {
        const fetchPlans = async () => {
          try {
            const res = await fetch(`${API_BASE}/plans`);
            if (!res.ok) throw new Error('Failed fetching plans');
            const data = await res.json();
            const mapped = data.slice(0,3).map((p: any) => ({
              id: p._id || p.id,
              price: p.price,
              data: p.data,
              validity: p.validity,
              talktime: p.calls || 'Unlimited',
              description: p.description || '',
              category: p.category || 'Popular'
            }));
            setPlans(mapped);
          } catch (e) {
            console.error('Error loading plans for preview', e);
            setPlans([]);
          }
        };
        fetchPlans();
      }, []);

      if (plans.length === 0) {
        return (
          <>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-primary-600">
                <Zap size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Recharge completes in less than 10 seconds. No waiting, no processing delays.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                <Shield size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">100% Secure</h3>
              <p className="text-gray-600">Bank-grade encryption ensures your payment details are always safe.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4 text-purple-600">
                <Gift size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">Exclusive Rewards</h3>
              <p className="text-gray-600">Earn cashback and unlock coupons with every recharge you make.</p>
            </div>
          </>
        );
      }

      return (
        <>
          {plans.map((p) => (
            <div key={p.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold">₹{p.price}</h3>
                <span className="text-sm text-gray-500">{p.validity}</span>
              </div>
              <p className="text-gray-600">{p.data} • {p.description}</p>
            </div>
          ))}
        </>
      );
    };
