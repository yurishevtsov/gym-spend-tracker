export interface MembershipConfig {
  startDate: string;
  monthlyAmount: number;
  hasAnnualFee: boolean;
  annualFeeAmount: number;
  annualFeeBillingDate: string;
  initialSessionCount: number;
}

export interface Session {
  id: string;
  date: string;
}

export interface MembershipData {
  config: MembershipConfig;
  sessions: Session[];
}

export interface BillingEvent {
  id: string;
  date: string;
  type: 'monthly' | 'annual';
  amount: number;
  description: string;
}

export interface MembershipMetrics {
  totalSpent: number;
  daysElapsed: number;
  costPerDay: number;
  costPerSession: number;
  totalSessions: number;
  monthlyPayments: number;
  annualPayments: number;
}

export const DEFAULT_CONFIG: MembershipConfig = {
  startDate: '',
  monthlyAmount: 0,
  hasAnnualFee: false,
  annualFeeAmount: 0,
  annualFeeBillingDate: '',
  initialSessionCount: 0,
};
