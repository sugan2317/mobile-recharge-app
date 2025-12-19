import { API_BASE } from '../constants.js';

export const apiService = {
  async getPlans(operator = null) {
    const url = operator ? `${API_BASE}/plans?operator=${operator}` : `${API_BASE}/plans`;
    const response = await fetch(url);
    return response.json();
  },

  async createRecharge(data) {
    const response = await fetch(`${API_BASE}/recharges`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async getRecharges() {
    const response = await fetch(`${API_BASE}/recharges`);
    return response.json();
  },

  async createUser(userData) {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  async loginUser(credentials) {
    const response = await fetch(`${API_BASE}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  }
};