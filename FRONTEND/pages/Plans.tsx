import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecharge } from '../context/RechargeContext';
import { API_BASE } from '../constants';
import { PlanCard } from '../components/PlanCard';
import { Button } from '../components/ui/Button';
import { Plan } from '../types';
import { Search, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { getPlanRecommendation } from '../services/geminiService';

const TABS = ['Popular', 'Data', 'Unlimited', 'Validity'];

export const Plans = () => {
  const navigate = useNavigate();
  const { state, setSelectedPlan } = useRecharge();
  const [activeTab, setActiveTab] = useState('Popular');
  const [searchTerm, setSearchTerm] = useState('');
  
  // AI State
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [showAi, setShowAi] = useState(false);

  // Filter plans logic
  const [plans, setPlans] = React.useState<Plan[]>([]);

  const mapCategory = (backendCat: string) => {
    if (!backendCat) return 'Popular';
    const map: Record<string, Plan['category']> = {
      POPULAR: 'Popular',
      ANNUAL: 'Unlimited',
      DATA_ONLY: 'Data',
      TOP_UP: 'Validity'
    };
    return map[backendCat] || 'Popular';
  };

  React.useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await fetch(`${API_BASE}/plans`);
        if (!res.ok) throw new Error('Failed fetching plans');
        const data = await res.json();
        const mapped = data.map((p: any) => ({
          id: p._id || p.id,
          price: p.price,
          data: p.data,
          validity: p.validity,
          talktime: p.calls || 'Unlimited',
          description: p.description || '',
          category: mapCategory(p.category),
        }));
        setPlans(mapped);
      } catch (e) {
        console.error('Error loading plans', e);
        setPlans([]);
      }
    };
    fetchPlans();
  }, []);

  const filteredPlans = plans.filter(plan => {
    const matchesTab = activeTab === 'All' || plan.category === activeTab;
    const matchesSearch = plan.price.toString().includes(searchTerm) || 
                          plan.data.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plan.validity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handlePlanSelect = (plan: Plan) => {
    setSelectedPlan(plan);
    navigate('/payment');
  };

  const handleAiAsk = async () => {
    if (!aiQuery.trim()) return;
    setIsThinking(true);
    setAiResponse(null);
    try {
        const result = await getPlanRecommendation(aiQuery, plans);
      setAiResponse(result);
    } catch (e) {
      setAiResponse("Something went wrong. Please try again.");
    } finally {
      setIsThinking(false);
    }
  };

  if (!state.mobile) {
    // Redirect if direct access without number
    React.useEffect(() => navigate('/'), [navigate]);
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm text-gray-500">Recharging for</p>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                {state.mobile}
                <span className={`text-xs px-2 py-0.5 rounded-full text-white ${state.operator?.color || 'bg-gray-500'}`}>
                  {state.operator?.name}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                  {state.circle?.name}
                </span>
              </h2>
            </div>
            <Button variant="outline" size="sm" onClick={() => navigate('/')}>Change</Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        
        {/* Search & AI Bar */}
        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by amount or benefits..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setShowAi(!showAi)}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
          >
            <Sparkles size={18} /> <span className="hidden sm:inline">Ask AI</span>
          </button>
        </div>

        {/* AI Section (Collapsible) */}
        {showAi && (
          <div className="mb-8 bg-white rounded-xl shadow-lg border border-purple-100 p-6 animate-fadeIn">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Sparkles size={18} className="text-purple-600"/> AI Plan Recommender
            </h3>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="e.g., I need 2GB daily data for 3 months with Netflix"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiAsk()}
              />
              <Button onClick={handleAiAsk} disabled={isThinking} className="bg-purple-600 hover:bg-purple-700">
                {isThinking ? 'Thinking...' : 'Ask'}
              </Button>
            </div>
            {aiResponse && (
              <div className="bg-purple-50 p-4 rounded-lg text-sm text-gray-800 border border-purple-100">
                <p className="whitespace-pre-wrap">{aiResponse}</p>
              </div>
            )}
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPlans.length > 0 ? (
            filteredPlans.map(plan => (
              <PlanCard 
                key={plan.id} 
                plan={plan} 
                onSelect={handlePlanSelect} 
              />
            ))
          ) : (
             <div className="col-span-full text-center py-12">
               <div className="inline-block p-4 rounded-full bg-gray-100 mb-4">
                 <Filter size={32} className="text-gray-400" />
               </div>
               <p className="text-gray-500">No plans found matching your filters.</p>
               <button 
                onClick={() => { setSearchTerm(''); setActiveTab('Popular'); }}
                className="mt-2 text-primary-600 font-medium hover:underline"
               >
                 Clear filters
               </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
