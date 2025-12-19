import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecharge } from '../context/RechargeContext';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import { Button } from '../components/ui/Button';
import { CreditCard, Smartphone, Building, ShieldCheck, ArrowLeft, CheckCircle, Wallet } from 'lucide-react';

export const Payment = () => {
  const navigate = useNavigate();
  const { state, reset } = useRecharge();
  const { user } = useAuth();
  const [method, setMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    if (!state.selectedPlan) navigate('/plans');
  }, [state.selectedPlan, navigate]);

  const handlePay = async () => {
    setProcessing(true);
    try {
      // Store recharge data in MongoDB
      const rechargeData = {
        mobile: state.mobile,
        operator: state.operator?.name || 'Unknown',
        circle: state.circle?.name || 'Unknown',
        planId: state.selectedPlan.id,
        amount: state.selectedPlan.price,
        planDetails: `${state.selectedPlan.data} - ${state.selectedPlan.validity}`,
        paymentMethod: method,
        status: 'Success'
      };
      
      await apiService.createRecharge(rechargeData);
      
      setTimeout(() => {
        setProcessing(false);
        setSuccess(true);
        setTimeout(() => {
          reset();
          navigate('/dashboard'); 
        }, 3000);
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      setProcessing(false);
      alert('Payment failed. Please try again.');
    }
  };

  if (!state.selectedPlan) return null;

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full animate-bounce-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600 w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Recharge Successful!</h2>
          <p className="text-gray-600 mb-6">Order ID: #{Math.floor(Math.random() * 1000000)}</p>
          <div className="bg-gray-50 p-4 rounded-xl mb-6 text-left">
             <div className="flex justify-between mb-2">
                <span className="text-gray-500 text-sm">Amount</span>
                <span className="font-bold">₹{state.selectedPlan.price}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Mobile</span>
                <span className="font-bold">{state.mobile}</span>
             </div>
          </div>
          <p className="text-xs text-gray-500">Redirecting to Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-gray-800 mb-6"
        >
          <ArrowLeft size={18} className="mr-1" /> Back
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Payment Options</h1>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-6 border-b border-gray-100 bg-primary-50">
             <div className="flex justify-between items-center">
               <div>
                 <p className="text-sm text-gray-500 mb-1">Recharging for</p>
                 <p className="text-lg font-bold">{state.mobile}</p>
                 <p className="text-sm text-gray-600">{state.operator?.name} - {state.circle?.name}</p>
               </div>
               <div className="text-right">
                  <p className="text-3xl font-bold text-primary-600">₹{state.selectedPlan.price}</p>
                  <p className="text-xs text-gray-500">Amount</p>
               </div>
             </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-gray-50 p-2 md:p-4 md:border-r border-gray-100 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
              <button 
                onClick={() => setMethod('upi')}
                className={`flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-all min-w-[120px] md:min-w-0 ${method === 'upi' ? 'bg-white shadow text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Smartphone size={20} /> UPI
              </button>
              <button 
                onClick={() => setMethod('card')}
                className={`flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-all min-w-[120px] md:min-w-0 ${method === 'card' ? 'bg-white shadow text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <CreditCard size={20} /> Card
              </button>
              <button 
                onClick={() => setMethod('netbanking')}
                className={`flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-all min-w-[120px] md:min-w-0 ${method === 'netbanking' ? 'bg-white shadow text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Building size={20} /> Net Banking
              </button>
              <button className="flex items-center gap-3 p-3 rounded-lg text-sm font-medium text-gray-400 cursor-not-allowed">
                <Wallet size={20} /> Wallets (N/A)
              </button>
            </div>

            <div className="flex-1 p-6">
              {method === 'upi' && (
                <div className="animate-fadeIn">
                  <h3 className="text-lg font-semibold mb-4">Pay via UPI</h3>
                  <div className="space-y-4">
                     <button className="w-full border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <span className="font-medium flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-xs">Ph</div>
                           PhonePe
                        </span>
                        <div className="w-4 h-4 rounded-full border border-gray-300"></div>
                     </button>
                     <button className="w-full border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <span className="font-medium flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs">G</div>
                           Google Pay
                        </span>
                        <div className="w-4 h-4 rounded-full border border-gray-300"></div>
                     </button>
                     <div className="pt-4">
                        <p className="text-sm font-medium mb-2">Or enter UPI ID</p>
                        <input type="text" placeholder="e.g. mobile@upi" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                     </div>
                  </div>
                </div>
              )}

              {method === 'card' && (
                <div className="animate-fadeIn">
                  <h3 className="text-lg font-semibold mb-4">Enter Card Details</h3>
                  <div className="space-y-4">
                    <input type="text" placeholder="Card Number" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    <div className="flex gap-4">
                        <input type="text" placeholder="MM/YY" className="w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                        <input type="password" placeholder="CVV" className="w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    </div>
                    <input type="text" placeholder="Name on Card" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
              )}

              {method === 'netbanking' && (
                <div className="animate-fadeIn">
                    <h3 className="text-lg font-semibold mb-4">Select Bank</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {['HDFC', 'SBI', 'ICICI', 'Axis', 'Kotak', 'PNB'].map(bank => (
                            <button key={bank} className="border border-gray-200 rounded-lg py-3 text-sm hover:bg-gray-50 font-medium">
                                {bank}
                            </button>
                        ))}
                    </div>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-gray-100">
                <Button 
                    fullWidth 
                    size="lg" 
                    onClick={handlePay} 
                    disabled={processing}
                    className="relative overflow-hidden"
                >
                    {processing ? (
                        <span className="flex items-center gap-2">Processing...</span>
                    ) : (
                        `Pay ₹${state.selectedPlan.price}`
                    )}
                </Button>
                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
                    <ShieldCheck size={14} /> 100% Secure Transaction
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
