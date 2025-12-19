import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Smartphone, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

export const Login = () => {
  const [step, setStep] = useState('phone');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (mobile.length === 10) {
      setStep('otp');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp === '1234') {
      try {
        // Store user in database
        await apiService.createUser({
          name: name || 'Guest User',
          mobile: mobile,
          email: `${mobile}@example.com`,
          password: '1234'
        });
        
        login(mobile, name || 'Guest User');
        navigate(-1);
      } catch (error) {
        console.log('User might already exist, logging in anyway');
        login(mobile, name || 'Guest User');
        navigate(-1);
      }
    } else {
      alert('Invalid OTP. Use 1234.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-sky-500 px-8 py-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-indigo-100 text-sm">Secure login to manage your recharges</p>
        </div>

        <div className="p-8">
          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div>
                <Input
                  label="Full Name (Optional)"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <div className="relative">
                  <Smartphone className="absolute top-9 left-3 text-gray-400" size={20} />
                  <Input
                    label="Mobile Number"
                    placeholder="Enter 10-digit number"
                    type="tel"
                    maxLength={10}
                    className="pl-10"
                    value={mobile}
                    onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '');
                        setMobile(val);
                    }}
                    required
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">We'll send you a One Time Password (OTP).</p>
              </div>
              <Button type="submit" fullWidth disabled={mobile.length !== 10} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                Get OTP <ArrowRight size={16} className="ml-2" />
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                  <ShieldCheck size={32} className="text-white" />
                </div>
                <p className="text-gray-600">Enter OTP sent to <span className="font-semibold text-gray-900">+91 {mobile}</span></p>
                <button 
                  type="button" 
                  onClick={() => setStep('phone')} 
                  className="text-white/90 text-sm font-medium hover:underline mt-2"
                >
                  Change Number
                </button>
              </div>

              <div className="relative">
                <Lock className="absolute top-9 left-3 text-gray-400" size={20} />
                <Input
                  label="Enter OTP"
                  placeholder="XXXX"
                  type="password"
                  maxLength={4}
                  className="pl-10 tracking-widest text-center text-lg"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  autoFocus
                />
                <p className="text-xs text-center text-gray-400 mt-2">Hint: Use 1234</p>
              </div>
              
              <Button type="submit" fullWidth disabled={otp.length !== 4} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                Verify & Login
              </Button>
            </form>
          )}
        </div>
        
        <div className="bg-gray-50 px-8 py-4 text-center border-t border-gray-100">
            <p className="text-xs text-gray-500">
            By proceeding, you agree to our <a href="#" className="text-indigo-600 hover:underline">Terms</a> and <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};
