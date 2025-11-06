// User types
export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: 'admin' | 'member' | 'viewer';
  emailVerified: boolean;
  phone?: string;
  whatsapp?: string;
  additionalEmail?: string;
  company?: string;
  createdAt: string;
  subscription: Subscription;
  onboarding: OnboardingProgress;
}

export interface Subscription {
  plan: 'essential' | 'smart';
  status: 'active' | 'inactive' | 'cancelled' | 'trial';
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  startDate: string;
  nextBillingDate: string;
  amount: number;
}

export interface OnboardingProgress {
  emailVerified: boolean;
  planSelected: boolean;
  emailProviderConnected: boolean;
  warmupStarted: boolean;
  currentStep: number;
}

// Plan types
export interface Plan {
  id: string;
  name: string;
  displayName: string;
  price: {
    monthly: number;
    quarterly: number;
    yearly: number;
    currency: string;
  };
  originalPrice: {
    monthly: number;
  };
  popular: boolean;
  features: string[];
  limits: {
    emailAccounts: number;
    warmupEmails: number;
    dailyVolume: number;
  };
}

// Email Account types
export interface EmailAccount {
  id: string;
  userId: string;
  email: string;
  provider: string;
  status: 'active' | 'inactive' | 'error';
  connected: boolean;
  warmupStatus: 'not_started' | 'starting' | 'in_progress' | 'completed' | 'paused';
  warmupProgress: number;
  deliverabilityScore: number;
  dnsRecords: {
    spf: DNSRecord;
    dkim: DNSRecord;
    dmarc: DNSRecord;
    mx: DNSRecord;
  };
  stats: EmailStats;
  connectedAt: string;
  lastWarmupEmail: string;
}

export interface DNSRecord {
  status: 'valid' | 'warning' | 'error' | 'missing';
  value?: string;
  selector?: string;
  policy?: string;
  records?: string[];
}

export interface EmailStats {
  emailsSent: number;
  emailsReceived: number;
  openRate: number;
  replyRate: number;
  bounceRate: number;
}

// Invoice types
export interface Invoice {
  id: string;
  userId: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue' | 'cancelled';
  plan: string;
  billingCycle: string;
  amount: number;
  currency: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  paidAt?: string;
  paymentMethod?: string;
  cardLast4?: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

// Analytics types
export interface DashboardAnalytics {
  userId: string;
  deliverabilityScore: number;
  totalEmailsSent: number;
  totalEmailsReceived: number;
  averageOpenRate: number;
  averageReplyRate: number;
  averageBounceRate: number;
  activeEmailAccounts: number;
  warmupProgress: number;
  dnsHealthScore: number;
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: 'email_sent' | 'email_received' | 'dns_check' | 'warmup_milestone' | 'plan_changed';
  description: string;
  timestamp: string;
  status: 'success' | 'warning' | 'error';
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company?: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: Omit<User, 'password'>;
  token?: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
