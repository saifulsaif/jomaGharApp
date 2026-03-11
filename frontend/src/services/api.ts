import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      timeout: 30000,
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired, clear storage
          await AsyncStorage.removeItem('auth_token');
          await AsyncStorage.removeItem('user_data');
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth methods
  async loginWithPhone(phone: string, password: string) {
    const response = await this.api.post('/login/phone', { phone, password });
    if (response.data.token) {
      await AsyncStorage.setItem('auth_token', response.data.token);
      await AsyncStorage.setItem('user_data', JSON.stringify(response.data.user));
    }
    return response.data;
  }

  async register(data: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
  }) {
    const response = await this.api.post('/register', data);
    return response.data;
  }

  async logout() {
    try {
      await this.api.post('/logout');
    } catch (e) {
      // Ignore logout errors
    }
    await AsyncStorage.removeItem('auth_token');
    await AsyncStorage.removeItem('user_data');
  }

  async getProfile() {
    const response = await this.api.get('/profile');
    return response.data;
  }

  // Dashboard
  async getDashboard() {
    const response = await this.api.get('/dashboard');
    return response.data;
  }

  // Members
  async getMembers(somitiId?: number) {
    const params = somitiId ? { somiti_id: somitiId } : {};
    const response = await this.api.get('/members', { params });
    return response.data;
  }

  async getMemberDetails(id: number) {
    const response = await this.api.get(`/members/${id}`);
    return response.data;
  }

  // Transactions
  async getTransactions(params?: { page?: number; limit?: number }) {
    const response = await this.api.get('/transactions', { params });
    return response.data;
  }

  async getUserDeposits() {
    const response = await this.api.get('/user-deposits');
    return response.data;
  }

  // Somiti
  async getSomitiList() {
    const response = await this.api.get('/somiti/list');
    return response.data;
  }

  async getSomitiDetails(id: number) {
    const response = await this.api.get(`/somiti/${id}`);
    return response.data;
  }

  async joinSomiti(code: string) {
    const response = await this.api.post('/somiti/join', { code });
    return response.data;
  }

  // Meetings
  async getMeetings() {
    const response = await this.api.get('/meetings');
    return response.data;
  }

  async getMeetingDetails(id: number) {
    const response = await this.api.get(`/meetings/${id}`);
    return response.data;
  }

  // Messages
  async getMessages(somitiId?: number) {
    const params = somitiId ? { somiti_id: somitiId } : {};
    const response = await this.api.get('/messages', { params });
    return response.data;
  }

  async sendMessage(data: { somiti_id: number; message: string; type?: string }) {
    const response = await this.api.post('/messages/send', data);
    return response.data;
  }

  // Notices
  async getNotices() {
    const response = await this.api.get('/notices');
    return response.data;
  }

  // Reports
  async getMemberOverview() {
    const response = await this.api.get('/reports/member-overview');
    return response.data;
  }

  async getTransactionSummary() {
    const response = await this.api.get('/reports/transaction-summary');
    return response.data;
  }

  async getDueReport() {
    const response = await this.api.get('/reports/due');
    return response.data;
  }

  async getPaymentHistory() {
    const response = await this.api.get('/reports/payment-history');
    return response.data;
  }

  async getGeneralLedger() {
    const response = await this.api.get('/reports/general-ledger');
    return response.data;
  }

  async getBalanceSheet() {
    const response = await this.api.get('/reports/balance-sheet');
    return response.data;
  }

  async getActivityLog() {
    const response = await this.api.get('/reports/activity-log');
    return response.data;
  }

  // Finance
  async getFinance() {
    const response = await this.api.get('/finance');
    return response.data;
  }

  // Roles
  async getRoles() {
    const response = await this.api.get('/roles');
    return response.data;
  }

  // Rules
  async getRules() {
    const response = await this.api.get('/rules-regulations');
    return response.data;
  }

  // Subscriptions
  async getSubscriptions() {
    const response = await this.api.get('/subscriptions');
    return response.data;
  }

  async getPackages() {
    const response = await this.api.get('/packages');
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;
