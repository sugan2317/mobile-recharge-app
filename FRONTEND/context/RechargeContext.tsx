import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Operator, Circle, Plan } from '../types';
import { OPERATORS, CIRCLES } from '../constants';

interface RechargeState {
  mobile: string;
  operator: Operator | null;
  circle: Circle | null;
  selectedPlan: Plan | null;
}

interface RechargeContextType {
  state: RechargeState;
  setMobile: (mobile: string) => void;
  setOperator: (opId: string) => void;
  setCircle: (circleId: string) => void;
  setSelectedPlan: (plan: Plan) => void;
  reset: () => void;
}

const RechargeContext = createContext<RechargeContextType | undefined>(undefined);

// Fix: Make children optional in props definition to satisfy TypeScript usage in App.tsx
export const RechargeProvider = ({ children }: { children?: ReactNode }) => {
  const [state, setState] = useState<RechargeState>({
    mobile: '',
    operator: null,
    circle: null,
    selectedPlan: null,
  });

  const setMobile = (mobile: string) => {
    // Auto-detect operator mock logic
    let detectedOp = state.operator;
    if (mobile.length >= 4 && !state.operator) {
      const firstDigit = mobile[0];
      if (['6', '7'].includes(firstDigit)) detectedOp = OPERATORS.find(o => o.id === 'jio') || null;
      else if (['8', '9'].includes(firstDigit)) detectedOp = OPERATORS.find(o => o.id === 'airtel') || null;
    }

    setState(prev => ({
      ...prev,
      mobile,
      operator: detectedOp || prev.operator,
      circle: prev.circle || CIRCLES[0] // Default to first circle if empty
    }));
  };

  const setOperator = (opId: string) => {
    const op = OPERATORS.find(o => o.id === opId) || null;
    setState(prev => ({ ...prev, operator: op }));
  };

  const setCircle = (circleId: string) => {
    const cir = CIRCLES.find(c => c.id === circleId) || null;
    setState(prev => ({ ...prev, circle: cir }));
  };

  const setSelectedPlan = (plan: Plan) => {
    setState(prev => ({ ...prev, selectedPlan: plan }));
  };

  const reset = () => {
    setState({ mobile: '', operator: null, circle: null, selectedPlan: null });
  };

  return (
    <RechargeContext.Provider value={{ state, setMobile, setOperator, setCircle, setSelectedPlan, reset }}>
      {children}
    </RechargeContext.Provider>
  );
};

export const useRecharge = () => {
  const context = useContext(RechargeContext);
  if (!context) {
    throw new Error('useRecharge must be used within a RechargeProvider');
  }
  return context;
};