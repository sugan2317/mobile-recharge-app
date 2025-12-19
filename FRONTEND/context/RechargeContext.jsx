import React, { createContext, useContext, useState } from 'react';
import { OPERATORS, CIRCLES } from '../constants';

const RechargeContext = createContext(undefined);

export const RechargeProvider = ({ children }) => {
  const [state, setState] = useState({
    mobile: '',
    operator: null,
    circle: null,
    selectedPlan: null,
  });

  const setMobile = (mobile) => {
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
      circle: prev.circle || CIRCLES[0]
    }));
  };

  const setOperator = (opId) => {
    const op = OPERATORS.find(o => o.id === opId) || null;
    setState(prev => ({ ...prev, operator: op }));
  };

  const setCircle = (circleId) => {
    const cir = CIRCLES.find(c => c.id === circleId) || null;
    setState(prev => ({ ...prev, circle: cir }));
  };

  const setSelectedPlan = (plan) => {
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
