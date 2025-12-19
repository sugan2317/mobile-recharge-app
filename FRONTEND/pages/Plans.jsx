import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecharge } from '../context/RechargeContext';
import { apiService } from '../services/apiService';
import { PlanCard } from '../components/PlanCard';
import { Button } from '../components/ui/Button';
import { Search, Sparkles, Filter, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { getPlanRecommendation } from '../services/geminiService';

const TABS = ['Popular', 'Data', 'Unlimited', 'Validity'];

export const Plans = () => {
  const navigate = useNavigate();
  const { state, setSelectedPlan } = useRecharge();
  const [activeTab, setActiveTab] = useState('Popular');
  const [searchTerm, setSearchTerm] = useState('');

  // Data States
  const [plans, setPlans] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  // AI State
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [isThinking, setIsThinking] = useState(false);
  const [showAi, setShowAi] = useState(false);

  React.useEffect(() => {
    let isMounted = true;
    const fetchPlans = async () => {
      try {
        setLoading(true);
        setError(null);
        // Fetch by operator if selected, otherwise fetch all
        const operator = state.operator?.name?.toUpperCase();
        console.log("Fetching plans for operator:", operator || "ALL");
        const data = await apiService.getPlans(operator);

        if (isMounted) {
          if (Array.isArray(data)) {
            setPlans(data.map(p => ({
              id: p._id || p.id,
              price: p.price,
              data: p.data,
              validity: p.validity,
              talktime: p.calls || 'Unlimited',
              description: p.description || '',
              category: p.category ? p.category.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ') : 'Popular',
              rawCategory: p.category,
              status: p.status || 'Active',
              additionalBenefits: p.additionalBenefits || []
            })));
          } else {
            throw new Error("Invalid data received from server");
          }
        }
      } catch (e) {
        console.error('Error fetching plans', e);
        if (isMounted) {
          setError(e.message || "Failed to load plans. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchPlans();
    return () => { isMounted = false; };
  }, [state.operator]);

  const filteredPlans = plans.filter(plan => {
    // Case-insensitive comparison for tabs. 
    // Backend categories: POPULAR, ANNUAL, DATA_ONLY, TOP_UP
    // Frontend TABS: Popular, Data, Unlimited, Validity
    // Mapping: 
    // 'Popular' -> matches 'Popular' (normalized)
    // 'Data' -> matches 'Data Only' or 'Data'
    // 'Unlimited' -> matches 'Annual' or plans with high price? Or maybe we should adjust tabs to match backend?
    // Let's broaden the match for now.

    // Normalized check
    const planCat = plan.category.toLowerCase();
    const tab = activeTab.toLowerCase();

    let matchesTab = false;
    if (activeTab === 'All') matchesTab = true;
    else if (tab === 'popular' && planCat.includes('popular')) matchesTab = true;
    else if (tab === 'data' && (planCat.includes('data') || planCat.includes('top'))) matchesTab = true;
    else if (tab === 'unlimited' && (planCat.includes('annual') || plan.price > 500)) matchesTab = true;
    else if (tab === 'validity' && (planCat.includes('validity') || planCat.includes('annual'))) matchesTab = true;
    // Fallback if exact match
    else if (planCat === tab) matchesTab = true;

    // Search filter
    const matchesSearch = plan.price.toString().includes(searchTerm) ||
      plan.data.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plan.validity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handlePlanSelect = (plan) => {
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

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm text-gray-500">Recharging for</p>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                {state.mobile || 'No Mobile Selected'}
                {state.operator && (
                  <span className={`text-xs px-2 py-0.5 rounded-full text-white ${state.operator.color || 'bg-blue-600'}`}>
                    {state.operator.name}
                  </span>
                )}
                {state.circle && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                    {state.circle.name}
                  </span>
                )}
              </h2>
            </div>
            <Button variant="outline" size="sm" onClick={() => navigate('/')}>Change</Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab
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
              placeholder="Search by amount, data or validity..."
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
              <Sparkles size={18} className="text-purple-600" /> AI Plan Recommender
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
        <div className="min-h-[300px]">
          {loading ? (
            <div className="flex flex-col justify-center items-center h-64 text-gray-500">
              <Loader2 size={40} className="animate-spin text-primary-500 mb-4" />
              <p>Finding the best plans for you...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col justify-center items-center h-64 text-red-500 bg-red-50 rounded-xl border border-red-100">
              <AlertCircle size={40} className="mb-4" />
              <p className="font-medium">{error}</p>
              <Button variant="outline" className="mt-4 border-red-200 text-red-600 hover:bg-red-50" onClick={() => window.location.reload()}>Retry</Button>
            </div>
          ) : (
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
          )}
        </div>
      </div>
    </div>
  );
};

