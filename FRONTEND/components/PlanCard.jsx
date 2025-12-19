import React from 'react';
import { Button } from './ui/Button';
import { Check, Info } from 'lucide-react';

export const PlanCard = ({ plan, onSelect, selected }) => {
  return (
    <div
      className={`relative p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer bg-white hover:shadow-lg ${selected ? 'border-primary-500 bg-primary-50 ring-1 ring-primary-500' : 'border-gray-100 hover:border-gray-200'
        }`}
      onClick={() => onSelect(plan)}
    >
      {plan.tag && (
        <span className="absolute -top-3 left-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
          {plan.tag}
        </span>
      )}

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">₹{plan.price}</h3>
          <p className="text-xs text-gray-500 line-through">₹{plan.price + 50}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-primary-600">{plan.validity}</p>
          <p className="text-xs text-gray-500">Validity</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4 border-t border-b border-gray-100 py-3">
        <div>
          <p className="text-lg font-semibold text-gray-800">{plan.data}</p>
          <p className="text-xs text-gray-500">Data</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-gray-800">{plan.talktime}</p>
          <p className="text-xs text-gray-500">Voice</p>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4 flex items-start gap-2">
        <Info size={16} className="mt-0.5 text-gray-400 shrink-0" />
        {plan.description}
      </p>

      {plan.additionalBenefits && plan.additionalBenefits.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {plan.additionalBenefits.map((benefit, idx) => (
            <span key={idx} className="bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded text-[10px] font-medium">
              {benefit}
            </span>
          ))}
        </div>
      )}

      <Button
        variant={selected ? 'primary' : 'outline'}
        fullWidth
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(plan);
        }}
      >
        {selected ? 'Selected' : 'Select Plan'}
      </Button>
    </div>
  );
};
