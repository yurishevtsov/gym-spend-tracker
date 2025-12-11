import { useState, useEffect, useCallback } from 'react';
import { MembershipConfig, MembershipData, Session, BillingEvent, MembershipMetrics, DEFAULT_CONFIG } from '@/lib/types';
import { differenceInDays, differenceInMonths, parseISO, format, addMonths, addYears, isBefore, isAfter, startOfDay } from 'date-fns';

const STORAGE_KEY = 'membership-tracker-data';

export function useMembership() {
  const [data, setData] = useState<MembershipData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.config) {
          setData(parsed);
        } else {
          setData({ config: parsed, sessions: [] });
        }
      } catch {
        setData(null);
      }
    }
    setIsLoading(false);
  }, []);

  const saveConfig = useCallback((newConfig: MembershipConfig) => {
    const newData: MembershipData = {
      config: newConfig,
      sessions: data?.sessions || [],
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    setData(newData);
  }, [data?.sessions]);

  const addSession = useCallback((date?: string) => {
    if (!data) return;
    const session: Session = {
      id: `session-${Date.now()}`,
      date: date || format(new Date(), 'yyyy-MM-dd'),
    };
    const newData: MembershipData = {
      ...data,
      sessions: [...data.sessions, session],
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    setData(newData);
  }, [data]);

  const removeSession = useCallback((sessionId: string) => {
    if (!data) return;
    const newData: MembershipData = {
      ...data,
      sessions: data.sessions.filter(s => s.id !== sessionId),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    setData(newData);
  }, [data]);

  const clearData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(null);
  }, []);

  return {
    config: data?.config || null,
    sessions: data?.sessions || [],
    saveConfig,
    addSession,
    removeSession,
    clearData,
    isLoading,
  };
}

export function calculateBillingEvents(config: MembershipConfig): BillingEvent[] {
  if (!config.startDate || config.monthlyAmount <= 0) return [];

  const events: BillingEvent[] = [];
  const startDate = parseISO(config.startDate);
  const today = startOfDay(new Date());
  
  const monthsElapsed = differenceInMonths(today, startDate);
  
  for (let i = 0; i <= monthsElapsed; i++) {
    const billingDate = addMonths(startDate, i);
    if (isBefore(billingDate, today) || format(billingDate, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')) {
      events.push({
        id: `monthly-${i}`,
        date: format(billingDate, 'yyyy-MM-dd'),
        type: 'monthly',
        amount: config.monthlyAmount,
        description: `Monthly subscription`,
      });
    }
  }

  if (config.hasAnnualFee && config.annualFeeAmount > 0 && config.annualFeeBillingDate) {
    const firstAnnualDate = parseISO(config.annualFeeBillingDate);
    
    let annualIndex = 0;
    let currentAnnualDate = firstAnnualDate;
    
    while (!isAfter(currentAnnualDate, today)) {
      if (!isBefore(currentAnnualDate, startDate)) {
        events.push({
          id: `annual-${annualIndex}`,
          date: format(currentAnnualDate, 'yyyy-MM-dd'),
          type: 'annual',
          amount: config.annualFeeAmount,
          description: `Annual fee${annualIndex > 0 ? ` (Year ${annualIndex + 1})` : ''}`,
        });
      }
      annualIndex++;
      currentAnnualDate = addYears(firstAnnualDate, annualIndex);
    }
  }

  events.sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime());

  return events;
}

export function calculateMetrics(config: MembershipConfig, events: BillingEvent[], sessions: Session[]): MembershipMetrics {
  if (!config.startDate) {
    return { totalSpent: 0, daysElapsed: 0, costPerDay: 0, costPerSession: 0, totalSessions: 0, monthlyPayments: 0, annualPayments: 0 };
  }

  const startDate = parseISO(config.startDate);
  const today = startOfDay(new Date());
  const daysElapsed = Math.max(1, differenceInDays(today, startDate) + 1);

  const monthlyPayments = events.filter(e => e.type === 'monthly').reduce((sum, e) => sum + e.amount, 0);
  const annualPayments = events.filter(e => e.type === 'annual').reduce((sum, e) => sum + e.amount, 0);
  const totalSpent = monthlyPayments + annualPayments;
  const costPerDay = totalSpent / daysElapsed;
  
  const totalSessions = (config.initialSessionCount || 0) + sessions.length;
  const costPerSession = totalSessions > 0 ? totalSpent / totalSessions : 0;

  return { totalSpent, daysElapsed, costPerDay, costPerSession, totalSessions, monthlyPayments, annualPayments };
}
