
import { LedgerEntry, BankEntry, ReconciliationMatch, ReconciliationStats } from '../contexts/reconciliation-context';

// Export PDF
export function exportToPDF(
  ledgerData: LedgerEntry[],
  bankData: BankEntry[],
  results: ReconciliationMatch[],
  stats: ReconciliationStats
) {
  try {
    // Création d'un document PDF simple avec les données
    const content = `
RAPPORT DE RÉCONCILIATION BANCAIRE
================================

Date du rapport: ${new Date().toLocaleDateString('fr-FR')}

STATISTIQUES GÉNÉRALES
---------------------
Taux de correspondance: ${stats.matchingPercentage.toFixed(1)}%
Écritures traitées: ${stats.totalLedgerEntries + stats.totalBankEntries}
Écritures réconciliées: ${stats.matchedEntries}
Non-appariées registre: ${stats.unmatchedLedger}
Non-appariées banque: ${stats.unmatchedBank}
Correspondances partielles: ${stats.partialMatches}
Écart total: ${stats.totalVariance.toFixed(2)} EUR

DÉTAIL DES CORRESPONDANCES
-------------------------
${results.map((result, index) => {
  const ledger = result.ledgerId ? ledgerData.find(l => l.id === result.ledgerId) : null;
  const bank = result.bankId ? bankData.find(b => b.id === result.bankId) : null;
  
  return `
${index + 1}. ${result.status}
${ledger ? `  Registre: ${ledger.date} | ${ledger.reference} | ${ledger.description} | ${ledger.debit || ledger.credit} EUR` : ''}
${bank ? `  Banque: ${bank.operationDate} | ${bank.bankId} | ${bank.description} | ${bank.amount} EUR` : ''}
  Écart: ${result.variance.toFixed(2)} EUR | Confiance: ${(result.confidence * 100).toFixed(0)}%
${result.notes ? `  Notes: ${result.notes}` : ''}
`;
}).join('')}
`;

    // Créer un blob et télécharger
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reconciliation_report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
  } catch (error) {
    console.error('Erreur export PDF:', error);
  }
}

// Export CSV
export function exportToCSV(
  ledgerData: LedgerEntry[],
  bankData: BankEntry[],
  results: ReconciliationMatch[],
  stats: ReconciliationStats
) {
  try {
    // En-tête du fichier CSV
    let csvContent = "Type,Date,Reference,Description,Montant,Devise,Statut,Ecart,Confiance,Notes\n";
    
    // Ajouter les données des correspondances
    results.forEach(result => {
      const ledger = result.ledgerId ? ledgerData.find(l => l.id === result.ledgerId) : null;
      const bank = result.bankId ? bankData.find(b => b.id === result.bankId) : null;
      
      if (ledger) {
        csvContent += `Registre,${ledger.date},"${ledger.reference}","${ledger.description}",${ledger.debit || ledger.credit},${ledger.currency},${result.status},${result.variance.toFixed(2)},${(result.confidence * 100).toFixed(0)}%,"${result.notes || ''}"\n`;
      }
      
      if (bank) {
        csvContent += `Banque,${bank.operationDate},"${bank.bankId}","${bank.description}",${bank.amount},${bank.currency},${result.status},${result.variance.toFixed(2)},${(result.confidence * 100).toFixed(0)}%,"${result.notes || ''}"\n`;
      }
    });

    // Créer un blob et télécharger
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reconciliation_data_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
  } catch (error) {
    console.error('Erreur export CSV:', error);
  }
}

// Export Excel (simulé comme CSV formaté)
export function exportToExcel(
  ledgerData: LedgerEntry[],
  bankData: BankEntry[],
  results: ReconciliationMatch[],
  stats: ReconciliationStats
) {
  try {
    // Créer un contenu formaté pour Excel
    let excelContent = "JOURNAL DE RÉCONCILIATION BANCAIRE\n";
    excelContent += `Date du rapport,${new Date().toLocaleDateString('fr-FR')}\n`;
    excelContent += `Taux de correspondance,${stats.matchingPercentage.toFixed(1)}%\n`;
    excelContent += `Écart total,${stats.totalVariance.toFixed(2)} EUR\n\n`;
    
    excelContent += "REGISTRE COMPTABLE\n";
    excelContent += "Date,Référence,Description,Débit,Crédit,Devise\n";
    ledgerData.forEach(entry => {
      excelContent += `${entry.date},"${entry.reference}","${entry.description}",${entry.debit},${entry.credit},${entry.currency}\n`;
    });
    
    excelContent += "\nRELEVÉ BANCAIRE\n";
    excelContent += "Date,ID Banque,Description,Montant,Devise\n";
    bankData.forEach(entry => {
      excelContent += `${entry.operationDate},"${entry.bankId}","${entry.description}",${entry.amount},${entry.currency}\n`;
    });
    
    excelContent += "\nRÉSULTATS DE RÉCONCILIATION\n";
    excelContent += "Type Correspondance,Statut,Écart,Confiance,Notes\n";
    results.forEach(result => {
      excelContent += `${result.matchType},${result.status},${result.variance.toFixed(2)},${(result.confidence * 100).toFixed(0)}%,"${result.notes || ''}"\n`;
    });

    // Créer un blob et télécharger
    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reconciliation_journal_${new Date().toISOString().split('T')[0]}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
  } catch (error) {
    console.error('Erreur export Excel:', error);
  }
}
