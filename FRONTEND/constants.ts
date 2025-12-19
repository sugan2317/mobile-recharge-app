import { Plan, Operator, Circle, Transaction } from './types';

export const OPERATORS: Operator[] = [
  { id: 'jio', name: 'Jio', color: 'bg-blue-600' },
  { id: 'airtel', name: 'Airtel', color: 'bg-red-600' },
  { id: 'vi', name: 'Vi', color: 'bg-yellow-500' },
  { id: 'bsnl', name: 'BSNL', color: 'bg-green-600' },
];

export const CIRCLES: Circle[] = [
  { id: 'delhi', name: 'Delhi NCR' },
  { id: 'mumbai', name: 'Mumbai' },
  { id: 'karnataka', name: 'Karnataka' },
  { id: 'tamilnadu', name: 'Tamil Nadu' },
  { id: 'maharashtra', name: 'Maharashtra & Goa' },
  { id: 'westbengal', name: 'West Bengal' },
];

export const MOCK_PLANS: Plan[] = [
  {
    id: 'p1',
    price: 299,
    data: '1.5GB/day',
    validity: '28 Days',
    talktime: 'Unlimited',
    description: 'Unlimited Voice + 100 SMS/day',
    category: 'Popular',
    tag: 'Best Seller'
  },
  {
    id: 'p2',
    price: 719,
    data: '2GB/day',
    validity: '84 Days',
    talktime: 'Unlimited',
    description: 'True 5G Unlimited Data',
    category: 'Popular',
    tag: 'Value'
  },
  {
    id: 'p3',
    price: 19,
    data: '1GB',
    validity: 'Base Plan',
    talktime: 'NA',
    description: 'Data Voucher',
    category: 'Data'
  },
  {
    id: 'p4',
    price: 2999,
    data: '2.5GB/day',
    validity: '365 Days',
    talktime: 'Unlimited',
    description: 'Long term validity + Prime Video',
    category: 'Unlimited'
  },
  {
    id: 'p5',
    price: 479,
    data: '1.5GB/day',
    validity: '56 Days',
    talktime: 'Unlimited',
    description: 'Mid-term validity saver',
    category: 'Popular'
  },
  {
    id: 'p6',
    price: 155,
    data: '2GB',
    validity: '24 Days',
    talktime: 'Unlimited',
    description: 'Entry level unlimited plan',
    category: 'Validity'
  },
  {
    id: 'p7',
    price: 149,
    data: '1GB/day',
    validity: '20 Days',
    talktime: 'Unlimited',
    description: 'Short term daily data',
    category: 'Popular'
  },
  {
    id: 'p8',
    price: 666,
    data: '1.5GB/day',
    validity: '84 Days',
    talktime: 'Unlimited',
    description: 'Online Exclusive',
    category: 'Unlimited'
  }
];

export const MOCK_HISTORY: Transaction[] = [
  {
    id: 'TXN100239',
    date: '2023-10-15',
    amount: 299,
    operator: 'Jio',
    mobile: '9876543210',
    status: 'Success',
    planDetails: '1.5GB/day - 28 Days'
  },
  {
    id: 'TXN100240',
    date: '2023-11-12',
    amount: 719,
    operator: 'Airtel',
    mobile: '9876543210',
    status: 'Success',
    planDetails: '2GB/day - 84 Days'
  },
  {
    id: 'TXN100245',
    date: '2023-12-05',
    amount: 19,
    operator: 'Vi',
    mobile: '9988776655',
    status: 'Failed',
    planDetails: '1GB Data Voucher'
  }
];

// Backend API base URL (development)
export const API_BASE = 'http://localhost:3000';
