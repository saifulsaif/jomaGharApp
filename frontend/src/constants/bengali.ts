// Bengali Language Strings
export const BN = {
  // App
  appName: 'জমাঘর',
  tagline: 'টাকা থাকবে আপনার কাছে, হিসাব থাকবে জমাঘরে',
  
  // Auth
  login: 'লগইন',
  logout: 'লগআউট',
  register: 'নিবন্ধন',
  phone: 'ফোন নম্বর',
  email: 'ইমেইল',
  password: 'পাসওয়ার্ড',
  confirmPassword: 'পাসওয়ার্ড নিশ্চিত করুন',
  firstName: 'প্রথম নাম',
  lastName: 'শেষ নাম',
  forgotPassword: 'পাসওয়ার্ড ভুলে গেছেন?',
  dontHaveAccount: 'অ্যাকাউন্ট নেই?',
  alreadyHaveAccount: 'অ্যাকাউন্ট আছে?',
  
  // Navigation
  dashboard: 'ড্যাশবোর্ড',
  messages: 'বার্তা',
  members: 'সদস্যগণ',
  transactions: 'লেনদেন',
  meetings: 'মিটিং',
  somiti: 'সমিতি',
  finance: 'অর্থায়ন',
  reports: 'রিপোর্ট',
  notices: 'নোটিশ',
  settings: 'সেটিংস',
  profile: 'প্রোফাইল',
  
  // Dashboard
  welcome: 'স্বাগতম',
  somitiView: 'সমিতি ভিউ',
  personalView: 'ব্যক্তিগত ভিউ',
  memberIdCard: 'সদস্য পরিচয়পত্র',
  active: 'সক্রিয়',
  currentBalance: 'বর্তমান ব্যালেন্স',
  totalDeposit: 'মোট জমা',
  totalWithdrawal: 'উত্তোলন',
  totalMembers: 'সদস্য সংখ্যা',
  recentTransactions: 'সাম্প্রতিক লেনদেন',
  lastFiveTransactions: 'আপনার শেষ ৫টি লেনদেনের তথ্য',
  seeAll: 'সব দেখুন',
  
  // Members
  memberList: 'সদস্য তালিকা',
  admin: 'অ্যাডমিন',
  member: 'সদস্য',
  moderator: 'মডারেটর',
  somitiAdmin: 'সমিতি-অ্যাডমিন',
  
  // Transactions
  monthlyDeposit: 'মাসিক জমা',
  withdrawal: 'উত্তোলন',
  via: 'মারফত',
  transactionHistory: 'লেনদেনের ইতিহাস',
  
  // Meetings
  upcomingMeetings: 'আসন্ন মিটিং',
  nextMeeting: 'পরবর্তী মিটিং',
  joinMeeting: 'মিটিংয়ে যোগ দিন',
  upcoming: 'আসন্ন',
  completed: 'সম্পন্ন',
  onlineMeeting: 'অনলাইন মিটিং',
  physicalMeeting: 'সশরীর মিটিং',
  meetingLocation: 'মিটিং স্থান',
  meetingLink: 'মিটিং লিংক',
  
  // Reports
  memberOverview: 'সদস্য সারাংশ',
  transactionSummary: 'লেনদেন সারাংশ',
  dueReport: 'বকেয়া রিপোর্ট',
  paymentHistory: 'পেমেন্ট ইতিহাস',
  generalLedger: 'সাধারণ খতিয়ান',
  balanceSheet: 'ব্যালেন্স শিট',
  activityLog: 'কার্যকলাপ লগ',
  
  // Notices
  allNotices: 'সব নোটিশ',
  newNotice: 'নতুন নোটিশ',
  
  // Settings
  roleManagement: 'ভূমিকা ব্যবস্থাপনা',
  rulesAndRegulations: 'নিয়মাবলী',
  subscriptions: 'সাবস্ক্রিপশন',
  
  // Common
  loading: 'লোড হচ্ছে...',
  error: 'ত্রুটি',
  success: 'সফল',
  cancel: 'বাতিল',
  save: 'সংরক্ষণ',
  edit: 'সম্পাদনা',
  delete: 'মুছুন',
  search: 'অনুসন্ধান',
  noData: 'কোন তথ্য নেই',
  refresh: 'রিফ্রেশ',
  
  // Date/Time
  today: 'আজ',
  yesterday: 'গতকাল',
  months: ['জানুয়ারী', 'ফেব্রুয়ারী', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'],
  
  // Currency
  taka: '৳',
  
  // Numbers in Bengali
  numbers: ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'],
};

// Helper function to convert English numbers to Bengali
export const toBengaliNumber = (num: number | string): string => {
  return String(num).replace(/[0-9]/g, (d) => BN.numbers[parseInt(d)]);
};

// Helper function to format currency in Bengali
export const formatBengaliCurrency = (amount: number): string => {
  const formatted = new Intl.NumberFormat('bn-BD').format(amount);
  return `${BN.taka}${formatted}`;
};

// Helper function to format date in Bengali
export const formatBengaliDate = (date: Date | string): string => {
  const d = new Date(date);
  const day = toBengaliNumber(d.getDate());
  const month = BN.months[d.getMonth()];
  const year = toBengaliNumber(d.getFullYear());
  return `${day} ${month}, ${year}`;
};

export default BN;
