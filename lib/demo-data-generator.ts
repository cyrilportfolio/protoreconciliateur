
import { LedgerEntry, BankEntry } from '../contexts/reconciliation-context';

export function generateDemoData(): { ledgerEntries: LedgerEntry[], bankEntries: BankEntry[] } {
  const ledgerEntries: LedgerEntry[] = [];
  const bankEntries: BankEntry[] = [];

  // Données réalistes pour le Luxembourg
  const descriptions = [
    'Salaire Novembre 2024',
    'Frais bancaires trimestriels',
    'Virement SEPA - Fournisseur IT',
    'Loyer bureaux Luxembourg-Ville',
    'Assurance responsabilité civile',
    'Frais de mission Bruxelles',
    'Facture électricité CREOS',
    'Remboursement TVA Q3 2024',
    'Achat matériel bureau',
    'Commission carte bancaire',
    'Virement salaire employé',
    'Frais notaire acquisition',
    'Cotisations sociales CNS',
    'Paiement fournisseur Allemagne',
    'Dividendes actions Total',
    'Frais gestion compte épargne',
    'Facture télécom POST',
    'Remboursement frais médicaux',
    'Achat logiciel comptabilité',
    'Prélèvement assurance auto',
    'Virement vers compte épargne',
    'Facture consultance juridique',
    'Remboursement client',
    'Frais change USD/EUR',
    'Paiement TVA Administration',
    'Commission transfert international',
    'Achat mobilier bureau',
    'Frais expertise comptable',
    'Virement DLA Piper',
    'Intérêts compte courant'
  ];

  const baseDate = new Date('2024-11-01');
  
  // Génération des 30 écritures comptables
  for (let i = 0; i < 30; i++) {
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() + Math.floor(Math.random() * 30));
    
    const description = descriptions[i];
    const reference = `REF${String(i + 1).padStart(4, '0')}`;
    const amount = Math.round((Math.random() * 5000 + 100) * 100) / 100;
    const isDebit = Math.random() > 0.4;

    ledgerEntries.push({
      id: `ledger_${i + 1}`,
      date: date.toISOString().split('T')[0],
      reference,
      description,
      debit: isDebit ? amount : 0,
      credit: isDebit ? 0 : amount,
      currency: 'EUR'
    });
  }

  // Génération des écritures bancaires avec 80% de correspondance
  const matchableCount = Math.floor(ledgerEntries.length * 0.8); // 24 écritures

  // 80% des écritures ont une correspondance (avec quelques variations)
  for (let i = 0; i < matchableCount; i++) {
    const ledgerEntry = ledgerEntries[i];
    const bankDate = new Date(ledgerEntry.date);
    
    // Introduire des variations réalistes
    if (Math.random() < 0.3) {
      bankDate.setDate(bankDate.getDate() + Math.floor(Math.random() * 3) - 1); // ±1-2 jours
    }

    let amount = ledgerEntry.debit || ledgerEntry.credit;
    
    // Inverser le signe pour les écritures bancaires
    if (ledgerEntry.debit > 0) {
      amount = -amount; // Débit comptable = sortie bancaire
    }

    // Quelques erreurs de saisie (±0.1% à 0.5%)
    if (Math.random() < 0.15) {
      const variance = amount * (Math.random() * 0.005);
      amount += Math.random() > 0.5 ? variance : -variance;
      amount = Math.round(amount * 100) / 100;
    }

    let description = ledgerEntry.description;
    // Parfois des descriptions légèrement différentes
    if (Math.random() < 0.2) {
      description = description.replace(/\d{4}/, '2024').substring(0, 25) + '...';
    }

    bankEntries.push({
      id: `bank_${i + 1}`,
      bankId: Math.random() < 0.7 ? ledgerEntry.reference : `BK${String(i + 1).padStart(4, '0')}`,
      operationDate: bankDate.toISOString().split('T')[0],
      description,
      amount,
      currency: 'EUR'
    });
  }

  // 20% d'écritures bancaires sans correspondance (3 écritures supplémentaires)
  const unmatchedBankDescriptions = [
    'Prélèvement frais de tenue de compte',
    'Virement externe non identifié',
    'Commission opération internationale'
  ];

  for (let i = 0; i < 3; i++) {
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() + Math.floor(Math.random() * 30));

    bankEntries.push({
      id: `bank_unmatched_${i + 1}`,
      bankId: `UNM${String(i + 1).padStart(3, '0')}`,
      operationDate: date.toISOString().split('T')[0],
      description: unmatchedBankDescriptions[i],
      amount: -(Math.round((Math.random() * 500 + 50) * 100) / 100),
      currency: 'EUR'
    });
  }

  // Mélanger les écritures bancaires pour plus de réalisme
  bankEntries.sort(() => Math.random() - 0.5);

  return { ledgerEntries, bankEntries };
}
