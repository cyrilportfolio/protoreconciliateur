
'use client';

import React, { createContext, useContext, useState } from 'react';

export interface LedgerEntry {
  id: string;
  date: string;
  reference: string;
  description: string;
  debit: number;
  credit: number;
  currency: string;
}

export interface BankEntry {
  id: string;
  bankId: string;
  operationDate: string;
  description: string;
  amount: number;
  currency: string;
}

export interface ReconciliationMatch {
  id: string;
  ledgerId?: string;
  bankId?: string;
  matchType: 'EXACT_ID_MATCH' | 'EXACT_AMOUNT_MATCH' | 'FUZZY_MATCH' | 'NO_MATCH';
  status: 'MATCHED' | 'UNMATCHED_LEDGER' | 'UNMATCHED_BANK' | 'PARTIAL_MATCH' | 'VARIANCE_DETECTED';
  variance: number;
  confidence: number;
  notes?: string;
}

export interface ReconciliationStats {
  totalLedgerEntries: number;
  totalBankEntries: number;
  matchedEntries: number;
  unmatchedLedger: number;
  unmatchedBank: number;
  partialMatches: number;
  matchingPercentage: number;
  totalVariance: number;
}

interface ReconciliationContextType {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  ledgerData: LedgerEntry[];
  setLedgerData: (data: LedgerEntry[]) => void;
  bankData: BankEntry[];
  setBankData: (data: BankEntry[]) => void;
  reconciliationResults: ReconciliationMatch[];
  setReconciliationResults: (results: ReconciliationMatch[]) => void;
  stats: ReconciliationStats | null;
  setStats: (stats: ReconciliationStats | null) => void;
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
  processingProgress: number;
  setProcessingProgress: (progress: number) => void;
}

const ReconciliationContext = createContext<ReconciliationContextType | undefined>(undefined);

export function ReconciliationProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [ledgerData, setLedgerData] = useState<LedgerEntry[]>([]);
  const [bankData, setBankData] = useState<BankEntry[]>([]);
  const [reconciliationResults, setReconciliationResults] = useState<ReconciliationMatch[]>([]);
  const [stats, setStats] = useState<ReconciliationStats | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);

  return (
    <ReconciliationContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        ledgerData,
        setLedgerData,
        bankData,
        setBankData,
        reconciliationResults,
        setReconciliationResults,
        stats,
        setStats,
        isProcessing,
        setIsProcessing,
        processingProgress,
        setProcessingProgress,
      }}
    >
      {children}
    </ReconciliationContext.Provider>
  );
}

export function useReconciliation() {
  const context = useContext(ReconciliationContext);
  if (context === undefined) {
    throw new Error('useReconciliation must be used within a ReconciliationProvider');
  }
  return context;
}
