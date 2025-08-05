
import { LedgerEntry, BankEntry, ReconciliationMatch } from '../contexts/reconciliation-context';

export class ReconciliationEngine {
  private ledgerEntries: LedgerEntry[];
  private bankEntries: BankEntry[];
  private matches: ReconciliationMatch[];

  constructor(ledgerEntries: LedgerEntry[], bankEntries: BankEntry[]) {
    this.ledgerEntries = ledgerEntries;
    this.bankEntries = bankEntries;
    this.matches = [];
  }

  public async processReconciliation(onProgress?: (progress: number) => void): Promise<ReconciliationMatch[]> {
    const totalSteps = 3;
    let currentStep = 0;

    // Étape 1: Correspondance exacte par ID/Référence
    await this.exactIdMatch();
    currentStep++;
    onProgress?.(Math.round((currentStep / totalSteps) * 100));

    // Étape 2: Correspondance exacte par montant  
    await this.exactAmountMatch();
    currentStep++;
    onProgress?.(Math.round((currentStep / totalSteps) * 100));

    // Étape 3: Correspondance floue
    await this.fuzzyMatch();
    currentStep++;
    onProgress?.(Math.round((currentStep / totalSteps) * 100));

    // Marquer les entrées non appariées
    this.markUnmatchedEntries();

    return this.matches;
  }

  private async exactIdMatch(): Promise<void> {
    const usedBankIds = new Set<string>();
    const usedLedgerIds = new Set<string>();

    for (const ledgerEntry of this.ledgerEntries) {
      if (usedLedgerIds.has(ledgerEntry.id)) continue;

      const bankMatch = this.bankEntries.find(bankEntry => 
        !usedBankIds.has(bankEntry.id) && 
        (bankEntry.bankId === ledgerEntry.reference || 
         bankEntry.description.includes(ledgerEntry.reference))
      );

      if (bankMatch) {
        const ledgerAmount = ledgerEntry.debit || ledgerEntry.credit;
        const variance = Math.abs(ledgerAmount - Math.abs(bankMatch.amount));
        
        this.matches.push({
          id: `match_${Date.now()}_${Math.random()}`,
          ledgerId: ledgerEntry.id,
          bankId: bankMatch.id,
          matchType: 'EXACT_ID_MATCH',
          status: variance === 0 ? 'MATCHED' : 'VARIANCE_DETECTED',
          variance,
          confidence: variance === 0 ? 1.0 : 0.9,
          notes: variance > 0 ? `Écart de ${variance.toFixed(2)} EUR` : undefined
        });

        usedLedgerIds.add(ledgerEntry.id);
        usedBankIds.add(bankMatch.id);
      }
    }

    // Simulation d'attente pour l'UX
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  private async exactAmountMatch(): Promise<void> {
    const usedBankIds = new Set(this.matches.map(m => m.bankId).filter(Boolean));
    const usedLedgerIds = new Set(this.matches.map(m => m.ledgerId).filter(Boolean));

    for (const ledgerEntry of this.ledgerEntries) {
      if (usedLedgerIds.has(ledgerEntry.id)) continue;

      const ledgerAmount = ledgerEntry.debit || ledgerEntry.credit;
      
      const bankMatch = this.bankEntries.find(bankEntry =>
        !usedBankIds.has(bankEntry.id) &&
        Math.abs(Math.abs(bankEntry.amount) - ledgerAmount) < 0.01 // Tolérance pour les arrondis
      );

      if (bankMatch) {
        const variance = Math.abs(ledgerAmount - Math.abs(bankMatch.amount));
        
        this.matches.push({
          id: `match_${Date.now()}_${Math.random()}`,
          ledgerId: ledgerEntry.id,
          bankId: bankMatch.id,
          matchType: 'EXACT_AMOUNT_MATCH',
          status: 'MATCHED',
          variance,
          confidence: 0.95,
          notes: 'Correspondance par montant exact'
        });

        usedLedgerIds.add(ledgerEntry.id);
        usedBankIds.add(bankMatch.id);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 500));
  }

  private async fuzzyMatch(): Promise<void> {
    const usedBankIds = new Set(this.matches.map(m => m.bankId).filter(Boolean));
    const usedLedgerIds = new Set(this.matches.map(m => m.ledgerId).filter(Boolean));

    for (const ledgerEntry of this.ledgerEntries) {
      if (usedLedgerIds.has(ledgerEntry.id)) continue;

      const ledgerAmount = ledgerEntry.debit || ledgerEntry.credit;
      const ledgerDate = new Date(ledgerEntry.date);
      
      let bestMatch: { entry: BankEntry; score: number } | null = null;

      for (const bankEntry of this.bankEntries) {
        if (usedBankIds.has(bankEntry.id)) continue;

        const bankDate = new Date(bankEntry.operationDate);
        const daysDiff = Math.abs((ledgerDate.getTime() - bankDate.getTime()) / (1000 * 60 * 60 * 24));
        const amountDiff = Math.abs(ledgerAmount - Math.abs(bankEntry.amount));
        const amountVariance = amountDiff / ledgerAmount;

        // Critères de matching flou: ±0.5% montant et ±3 jours
        if (amountVariance <= 0.005 && daysDiff <= 3) {
          const score = (1 - amountVariance) * (1 - daysDiff / 10); // Score basé sur proximité
          
          if (!bestMatch || score > bestMatch.score) {
            bestMatch = { entry: bankEntry, score };
          }
        }
      }

      if (bestMatch) {
        const variance = Math.abs(ledgerAmount - Math.abs(bestMatch.entry.amount));
        
        this.matches.push({
          id: `match_${Date.now()}_${Math.random()}`,
          ledgerId: ledgerEntry.id,
          bankId: bestMatch.entry.id,
          matchType: 'FUZZY_MATCH',
          status: variance > 0 ? 'PARTIAL_MATCH' : 'MATCHED',
          variance,
          confidence: bestMatch.score,
          notes: `Matching flou (score: ${(bestMatch.score * 100).toFixed(1)}%)`
        });

        usedLedgerIds.add(ledgerEntry.id);
        usedBankIds.add(bestMatch.entry.id);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 500));
  }

  private markUnmatchedEntries(): void {
    const matchedLedgerIds = new Set(this.matches.map(m => m.ledgerId).filter(Boolean));
    const matchedBankIds = new Set(this.matches.map(m => m.bankId).filter(Boolean));

    // Entrées du registre non appariées
    for (const ledgerEntry of this.ledgerEntries) {
      if (!matchedLedgerIds.has(ledgerEntry.id)) {
        this.matches.push({
          id: `unmatch_ledger_${Date.now()}_${Math.random()}`,
          ledgerId: ledgerEntry.id,
          matchType: 'NO_MATCH',
          status: 'UNMATCHED_LEDGER',
          variance: 0,
          confidence: 0,
          notes: 'Aucune correspondance trouvée dans le relevé bancaire'
        });
      }
    }

    // Entrées bancaires non appariées
    for (const bankEntry of this.bankEntries) {
      if (!matchedBankIds.has(bankEntry.id)) {
        this.matches.push({
          id: `unmatch_bank_${Date.now()}_${Math.random()}`,
          bankId: bankEntry.id,
          matchType: 'NO_MATCH',
          status: 'UNMATCHED_BANK',
          variance: 0,
          confidence: 0,
          notes: 'Aucune correspondance trouvée dans le registre comptable'
        });
      }
    }
  }
}

export function calculateReconciliationStats(
  ledgerEntries: LedgerEntry[],
  bankEntries: BankEntry[],
  matches: ReconciliationMatch[]
) {
  const totalLedgerEntries = ledgerEntries.length;
  const totalBankEntries = bankEntries.length;
  
  const matchedEntries = matches.filter(m => m.status === 'MATCHED').length;
  const unmatchedLedger = matches.filter(m => m.status === 'UNMATCHED_LEDGER').length;
  const unmatchedBank = matches.filter(m => m.status === 'UNMATCHED_BANK').length;
  const partialMatches = matches.filter(m => m.status === 'PARTIAL_MATCH' || m.status === 'VARIANCE_DETECTED').length;
  
  const matchingPercentage = totalLedgerEntries > 0 ? 
    ((matchedEntries + partialMatches) / totalLedgerEntries) * 100 : 0;
  
  const totalVariance = matches.reduce((sum, match) => sum + Math.abs(match.variance), 0);

  return {
    totalLedgerEntries,
    totalBankEntries,
    matchedEntries,
    unmatchedLedger,
    unmatchedBank,
    partialMatches,
    matchingPercentage,
    totalVariance
  };
}
