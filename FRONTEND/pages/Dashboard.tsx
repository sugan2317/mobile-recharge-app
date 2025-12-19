import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_BASE } from '../constants';
import { Button } from '../components/ui/Button';
import { useRecharge } from '../context/RechargeContext';
import { Clock, RefreshCw, Smartphone, Download, User as UserIcon } from 'lucide-react';

export const Dashboard = () => {
    const { user } = useAuth();
  const navigate = useNavigate();
  const { setMobile, setOperator } = useRecharge();
    const [history, setHistory] = React.useState<any[]>([]);

    if (!user) {
        React.useEffect(() => navigate('/login'), [navigate]);
        return null;
    }

    React.useEffect(() => {
        const fetchHistory = async () => {
            try {
                const url = `${API_BASE}/recharges`;
                const res = await fetch(url);
                if (!res.ok) throw new Error('Failed fetching recharges');
                const data = await res.json();
                setHistory(data);
            } catch (e) {
                console.error('Error loading recharges', e);
                setHistory([]);
            }
        };
        fetchHistory();
    }, []);

  const handleRepeatRecharge = (mobile: string, operatorName: string) => {
    setMobile(mobile);
    // Rough logic to find ID from name for demo
    const opId = operatorName.toLowerCase(); 
    setOperator(opId);
    navigate('/plans');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 h-fit">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                    <UserIcon size={32} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                    <p className="text-gray-500">{user.mobile}</p>
                </div>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Wallet Balance</span>
                    <span className="font-bold text-gray-900">₹0.00</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Saved Cards</span>
                    <span className="font-bold text-gray-900">2</span>
                </div>
            </div>
            <Button variant="outline" fullWidth className="mt-6">Edit Profile</Button>
          </div>

          {/* History Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Clock size={20} className="text-gray-400" /> Recent Transactions
                    </h2>
                    <button className="text-primary-600 text-sm font-medium hover:underline">View All</button>
                </div>
                
                <div className="divide-y divide-gray-100">
                    {history.map((txn: any) => (
                        <div key={txn._id || txn.id} className="p-6 hover:bg-gray-50 transition-colors">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-lg ${
                                        txn.operator === 'JIO' ? 'bg-blue-100 text-blue-700' :
                                        txn.operator === 'AIRTEL' ? 'bg-red-100 text-red-700' :
                                        'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        <Smartphone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">Recharge for {txn.mobileNumber || txn.mobile}</h3>
                                        <p className="text-sm text-gray-500">{(txn.planDetails && txn.planDetails.data) || txn.planDetails || ''}</p>
                                        <p className="text-xs text-gray-400 mt-1">{new Date(txn.createdAt).toLocaleString()} • {txn.referenceId || txn._id || txn.id}</p>
                                    </div>
                                </div>
                                <div className="text-right w-full sm:w-auto flex flex-row sm:flex-col justify-between items-center sm:items-end">
                                    <div>
                                        <p className="font-bold text-lg">₹{txn.planAmount || txn.amount}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                                            (txn.status === 'SUCCESS' || txn.status === 'Success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                            {txn.status}
                                        </span>
                                    </div>
                                    <div className="flex gap-2 mt-2 sm:mt-2">
                                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-200" title="Download Receipt">
                                            <Download size={16} />
                                        </button>
                                        <Button size="sm" variant="ghost" className="text-primary-600" onClick={() => handleRepeatRecharge(txn.mobileNumber || txn.mobile, txn.operator)}>
                                            <RefreshCw size={14} className="mr-1" /> Repeat
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
