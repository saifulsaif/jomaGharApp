// API Configuration
// Use local proxy to avoid CORS issues with external Laravel API
export const API_BASE_URL = process.env.EXPO_PUBLIC_BACKEND_URL 
  ? `${process.env.EXPO_PUBLIC_BACKEND_URL}/api`
  : 'https://member-connect-31.preview.emergentagent.com/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN_PHONE: '/login/phone',
  LOGIN_EMAIL: '/login/email',
  REGISTER: '/register',
  LOGOUT: '/logout',
  PROFILE: '/profile',
  
  // Dashboard
  DASHBOARD: '/dashboard',
  DASHBOARD_STATS: '/dashboard/stats',
  
  // Members
  MEMBERS: '/members',
  MEMBER_DETAILS: '/members/{id}',
  
  // Transactions
  TRANSACTIONS: '/transactions',
  USER_DEPOSITS: '/user-deposits',
  
  // Somiti
  SOMITI: '/somiti',
  SOMITI_LIST: '/somiti/list',
  SOMITI_DETAILS: '/somiti/{id}',
  SOMITI_JOIN: '/somiti/join',
  
  // Meetings
  MEETINGS: '/meetings',
  MEETING_DETAILS: '/meetings/{id}',
  
  // Messages
  MESSAGES: '/messages',
  MESSAGE_SEND: '/messages/send',
  
  // Notices
  NOTICES: '/notices',
  
  // Reports
  REPORTS: '/reports',
  MEMBER_OVERVIEW: '/reports/member-overview',
  TRANSACTION_SUMMARY: '/reports/transaction-summary',
  DUE_REPORT: '/reports/due',
  PAYMENT_HISTORY: '/reports/payment-history',
  GENERAL_LEDGER: '/reports/general-ledger',
  BALANCE_SHEET: '/reports/balance-sheet',
  ACTIVITY_LOG: '/reports/activity-log',
  
  // Finance
  FINANCE: '/finance',
  
  // Settings
  ROLES: '/roles',
  RULES: '/rules-regulations',
  SUBSCRIPTIONS: '/subscriptions',
  PACKAGES: '/packages',
};
