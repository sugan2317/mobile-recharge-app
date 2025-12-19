import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecharge } from '../context/RechargeContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { OPERATORS, CIRCLES } from '../constants';
import { Smartphone, MapPin, Zap, Shield, Gift } from 'lucide-react';
import { apiService } from '../services/apiService';

export const Home = () => {
  const navigate = useNavigate();
  const { state, setMobile, setOperator, setCircle, reset } = useRecharge();
  const [error, setError] = useState('');
  const [featuredPlans, setFeaturedPlans] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  // Reset flow when landing on home to start fresh
  useEffect(() => {
    reset();

    // Fetch Featured Plans (Popular Data Plans)
    const loadFeatured = async () => {
      try {
        const data = await apiService.getPlans(null, 'POPULAR');
        // Filter further for strictly Data or High Value if needed, or just take first 2 popular
        const popular = data.filter(p => p.status !== 'Inactive').slice(0, 2);
        setFeaturedPlans(popular);
      } catch (e) {
        console.error("Failed to load featured plans", e);
      } finally {
        setLoadingFeatured(false);
      }
    };
    loadFeatured();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e) => {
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
    <div className="min-h-[calc(100vh-64px)] bg-slate-50">
      {/* Hero Section (Premium Neon Gradient) */}
      <div className="bg-gradient-to-r from-violet-900 via-blue-800 to-cyan-500 pb-32 pt-10 px-4 rounded-b-[3rem] shadow-2xl relative overflow-hidden">
        {/* Decorative Neon Glows */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/30 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
          <div className="text-left">
            <div className="inline-block bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-semibold mb-6 border border-white/20 shadow-lg">
              ✨ Best Deals of the Season
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight drop-shadow-lg">
              Unlock <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">New Possibilities</span>
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-medium opacity-90 mb-8 leading-relaxed max-w-lg">
              Get 50% Cashback + Amazon Prime with our premium recharge plans. Limited time offer!
            </p>
          </div>

          <div className="relative transform hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-500 rounded-3xl blur-2xl opacity-40 -z-10"></div>
            <img
              src="/offer-banner.png"
              alt="Special Offer"
              className="rounded-3xl shadow-2xl border-4 border-white/20 w-full object-cover h-auto rotate-1 hover:rotate-0 transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* Main Recharge Card - Floating & Premium */}
      <div className="max-w-4xl mx-auto px-4 -mt-24 relative z-20">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-10 border border-white/50 ring-1 ring-black/5">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">

            <div className="lg:col-span-2">
              <div className="relative group">
                <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Mobile Number</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg select-none">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    className={`w-full pl-14 pr-4 py-3.5 border rounded-2xl bg-gray-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all text-xl font-bold tracking-wide text-gray-800 placeholder:text-gray-300 ${error ? 'border-red-300 ring-red-100' : 'border-gray-200'}`}
                    placeholder="98765 43210"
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
              <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Operator</label>
              <div className="relative">
                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select
                  className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 appearance-none cursor-pointer font-medium text-gray-700 transition-all"
                  value={state.operator?.id || ''}
                  onChange={(e) => setOperator(e.target.value)}
                >
                  <option value="" disabled>Select</option>
                  {OPERATORS.map(op => (
                    <option key={op.id} value={op.id}>{op.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Button
                type="submit"
                fullWidth
                size="lg"
                disabled={state.mobile.length !== 10}
                className="h-[54px] rounded-2xl text-lg font-bold shadow-xl shadow-primary-500/20 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 transition-all transform hover:scale-[1.02] active:scale-95"
              >
                Proceed
              </Button>
            </div>

            {error && <p className="col-span-full text-red-500 text-sm font-medium bg-red-50 p-2 rounded-lg text-center animate-shake">{error}</p>}
          </form>
        </div>
      </div>

      {/* Featured Offers (Ad Style Banners) */}
      {state.mobile.length === 0 && featuredPlans.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 mt-20 mb-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-1.5 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full"></div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Trending Offers For You</h2>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {featuredPlans.map((plan, i) => (
              <div key={plan.id || i} className="group relative rounded-[2rem] p-1 overflow-hidden shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all duration-300">
                {/* Dynamic Gradient Border */}
                <div className={`absolute inset-0 bg-gradient-to-r ${i % 2 === 0 ? 'from-pink-500 via-purple-500 to-indigo-500' : 'from-yellow-400 via-orange-500 to-red-500'} opacity-100`}></div>

                <div className="relative bg-white rounded-[1.8rem] h-full flex flex-col md:flex-row items-stretch overflow-hidden">
                  {/* Left Banner Side */}
                  <div className={`md:w-1/3 p-8 flex flex-col justify-center text-white bg-gradient-to-br ${i % 2 === 0 ? 'from-purple-700 to-indigo-800' : 'from-orange-600 to-red-700'} relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Gift size={120} />
                    </div>
                    <span className="inline-block bg-white/20 backdrop-blur-sm self-start px-3 py-1 rounded-lg text-xs font-bold mb-4 border border-white/20">
                      {i === 0 ? '🏆 TOP SELLER' : '⭐ BEST VALUE'}
                    </span>
                    <h3 className="text-3xl font-extrabold mb-2">{plan.operator}</h3>
                    <p className="text-white/90 font-medium text-lg border-l-4 border-white/50 pl-3">
                      {plan.description || "Limited Time Offer"}
                    </p>
                  </div>

                  {/* Right Details Side */}
                  <div className="flex-1 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                      <div className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">{plan.validity} VALIDITY</div>
                      <div className="flex items-end gap-2 mb-3 justify-center md:justify-start">
                        <span className="text-5xl font-black text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">₹{plan.price}</span>
                        <span className="text-lg text-red-400 line-through font-semibold mb-2">₹{Math.floor(plan.price * 1.2)}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-bold border border-blue-100">
                          <Zap size={16} className="fill-blue-700" /> {plan.data}
                        </div>
                        {plan.additionalBenefits && plan.additionalBenefits.map((b, idx) => (
                          idx < 2 && (
                            <div key={idx} className="bg-purple-50 text-purple-700 px-4 py-2 rounded-xl text-sm font-bold border border-purple-100">
                              + {b}
                            </div>
                          )
                        ))}
                      </div>
                    </div>

                    <div className="w-full md:w-auto">
                      <Button
                        className={`w-full md:w-auto text-white rounded-2xl px-10 py-4 shadow-xl text-lg font-bold transition-transform active:scale-95 ${i % 2 === 0 ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200' : 'bg-orange-600 hover:bg-orange-700 shadow-orange-200'}`}
                        onClick={() => {
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                          setOperator(OPERATORS.find(op => op.name.toUpperCase() === plan.operator.toUpperCase())?.id);
                          setError('Enter your number to grab this offer!');
                        }}
                      >
                        Claim Offer
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feature Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-12 opacity-80">Why Choose Revoke?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform">
              <Zap size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Lightning Fast</h3>
            <p className="text-gray-500 leading-relaxed">Recharge completes in milliseconds. Our optimized payment gateways ensure you never wait.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-green-600 group-hover:scale-110 transition-transform">
              <Shield size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Bank-Grade Security</h3>
            <p className="text-gray-500 leading-relaxed">Your data is encrypted with 256-bit SSL. We partner with top-tier banks for maximum safety.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 text-purple-600 group-hover:scale-110 transition-transform">
              <Gift size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Instant Rewards</h3>
            <p className="text-gray-500 leading-relaxed">Unlock exclusive coupons, cashback, and streaming subscriptions with every recharge.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
