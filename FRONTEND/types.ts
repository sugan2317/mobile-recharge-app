export interface Plan {
  id: string;
  price: number;
  data: string;
  validity: string;
  talktime: string;
  description: string;
  category: 'Popular' | 'Data' | 'Unlimited' | 'Validity' | 'Entertainment';
  tag?: string;
}

export interface User {
  name: string;
  mobile: string;
  isLoggedIn: boolean;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  operator: string;
  mobile: string;
  status: 'Success' | 'Failed' | 'Pending';
  planDetails?: string;
}

export interface Operator {
  id: string;
  name: string;
  color: string;
}

export interface Circle {
  id: string;
  name: string;
}
