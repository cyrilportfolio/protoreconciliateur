
'use client';

import { useState } from 'react';
import { FileDown, BarChart3, TrendingUp, AlertTriangle, CheckCircle, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { useLanguage } from '../../contexts/language-context';
import { useReconciliation } from '../../contexts/reconciliation-context';
import { exportToPDF, exportToCSV, exportToExcel } from '../../lib/export-utils';
import { ReconciliationChart } from '../reconciliation-chart';

export function Step3Results() {
  const { t } = useLanguage();
  const { 
    ledgerData, 
    bankData, 
    reconciliationResults, 
    stats, 
    setCurrentStep,
    setLedgerData,
    setBankData,
    setReconciliationResults,
    setStats
  } = useReconciliation();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  if (!stats) return null;

  // Filtrer les résultats par catégorie
  const getResultsByCategory = (category: string) => {
    switch (category) {
      case 'matched':
        return reconciliationResults.filter(r => r.status === 'MATCHED');
      case 'unmatchedLedger':
        return reconciliationResults.filter(r => r.status === 'UNMATCHED_LEDGER');
      case 'unmatchedBank':
        return reconciliationResults.filter(r => r.status === 'UNMATCHED_BANK');
      case 'partialMatches':
        return reconciliationResults.filter(r => 
          r.status === 'PARTIAL_MATCH' || r.status === 'VARIANCE_DETECTED'
        );
      default:
        return [];
    }
  };

  const handleExport = (type: 'pdf' | 'csv' | 'excel') => {
    try {
      switch (type) {
        case 'pdf':
          exportToPDF(ledgerData, bankData, reconciliationResults, stats);
          break;
        case 'csv':
          exportToCSV(ledgerData, bankData, reconciliationResults, stats);
          break;
        case 'excel':
          exportToExcel(ledgerData, bankData, reconciliationResults, stats);
          break;
      }
    } catch (error) {
      console.error(`Erreur lors de l'export ${type}:`, error);
    }
  };

  const handleNewReconciliation = () => {
    // Reset de l'état
    setCurrentStep(1);
    setLedgerData([]);
    setBankData([]);
    setReconciliationResults([]);
    setStats(null);
  };

  const categories = [
    {
      key: 'matched',
      title: t.step3.categories.matched,
      count: stats.matchedEntries,
      color: 'bg-green-500',
      textColor: 'text-green-700',
      bgColor: 'bg-green-50',
      icon: CheckCircle
    },
    {
      key: 'unmatchedLedger',
      title: t.step3.categories.unmatchedLedger,
      count: stats.unmatchedLedger,
      color: 'bg-red-500',
      textColor: 'text-red-700',
      bgColor: 'bg-red-50',
      icon: AlertTriangle
    },
    {
      key: 'unmatchedBank',
      title: t.step3.categories.unmatchedBank,
      count: stats.unmatchedBank,
      color: 'bg-orange-500',
      textColor: 'text-orange-700',
      bgColor: 'bg-orange-50',
      icon: AlertTriangle
    },
    {
      key: 'partialMatches',
      title: t.step3.categories.partialMatches,
      count: stats.partialMatches,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-700',
      bgColor: 'bg-yellow-50',
      icon: TrendingUp
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {t.step3.title}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {t.step3.subtitle}
        </p>
      </div>

      {/* KPIs */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t.step3.kpis.matchingRate}</p>
                <p className="text-2xl font-bold text-blue-600">
                  {stats.matchingPercentage.toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t.step3.kpis.totalVariance}</p>
                <p className="text-2xl font-bold text-red-600">
                  {stats.totalVariance.toFixed(2)} EUR
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t.step3.kpis.processedEntries}</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.totalLedgerEntries + stats.totalBankEntries}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Répartition des Correspondances</CardTitle>
        </CardHeader>
        <CardContent>
          {stats && <ReconciliationChart stats={stats} />}
        </CardContent>
      </Card>

      {/* Categories */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Card key={category.key} className={`hover:shadow-lg transition-shadow cursor-pointer ${category.bgColor}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <category.icon className={`w-8 h-8 ${category.textColor}`} />
                <Badge variant="secondary" className="bg-white">
                  {category.count}
                </Badge>
              </div>
              <h3 className={`font-semibold mb-2 ${category.textColor}`}>
                {category.title}
              </h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => setSelectedCategory(category.key)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Voir Détails
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
                  <DialogHeader>
                    <DialogTitle>{category.title} ({category.count})</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    {getResultsByCategory(category.key).map((result, index) => {
                      const ledgerEntry = result.ledgerId ? 
                        ledgerData.find(l => l.id === result.ledgerId) : null;
                      const bankEntry = result.bankId ? 
                        bankData.find(b => b.id === result.bankId) : null;

                      return (
                        <div key={index} className="border rounded-lg p-4 space-y-2">
                          {ledgerEntry && (
                            <div className="bg-blue-50 p-3 rounded">
                              <p className="font-medium text-blue-800">Registre Comptable</p>
                              <p className="text-sm text-blue-600">
                                {ledgerEntry.date} | {ledgerEntry.reference} | {ledgerEntry.description}
                              </p>
                              <p className="text-sm font-medium text-blue-700">
                                {ledgerEntry.debit ? `Débit: ${ledgerEntry.debit}` : `Crédit: ${ledgerEntry.credit}`} EUR
                              </p>
                            </div>
                          )}
                          {bankEntry && (
                            <div className="bg-green-50 p-3 rounded">
                              <p className="font-medium text-green-800">Relevé Bancaire</p>
                              <p className="text-sm text-green-600">
                                {bankEntry.operationDate} | {bankEntry.bankId} | {bankEntry.description}
                              </p>
                              <p className="text-sm font-medium text-green-700">
                                Montant: {bankEntry.amount} EUR
                              </p>
                            </div>
                          )}
                          {result.variance > 0 && (
                            <div className="bg-yellow-50 p-2 rounded">
                              <p className="text-sm text-yellow-700">
                                Écart: {result.variance.toFixed(2)} EUR | Confiance: {(result.confidence * 100).toFixed(0)}%
                              </p>
                            </div>
                          )}
                          {result.notes && (
                            <p className="text-xs text-gray-500 italic">{result.notes}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Export Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileDown className="w-5 h-5" />
            {t.step3.exports.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Button 
              onClick={() => handleExport('pdf')}
              variant="outline" 
              className="flex items-center gap-2 h-auto p-4"
            >
              <FileDown className="w-5 h-5 text-red-500" />
              <div className="text-left">
                <p className="font-medium">{t.step3.exports.pdf}</p>
                <p className="text-sm text-gray-500">Rapport détaillé complet</p>
              </div>
            </Button>

            <Button 
              onClick={() => handleExport('csv')}
              variant="outline" 
              className="flex items-center gap-2 h-auto p-4"
            >
              <FileDown className="w-5 h-5 text-green-500" />
              <div className="text-left">
                <p className="font-medium">{t.step3.exports.csv}</p>
                <p className="text-sm text-gray-500">Bilan synthétique</p>
              </div>
            </Button>

            <Button 
              onClick={() => handleExport('excel')}
              variant="outline" 
              className="flex items-center gap-2 h-auto p-4"
            >
              <FileDown className="w-5 h-5 text-blue-500" />
              <div className="text-left">
                <p className="font-medium">{t.step3.exports.excel}</p>
                <p className="text-sm text-gray-500">Journal détaillé</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={handleNewReconciliation}
          className="px-8"
        >
          {t.step3.newReconciliation}
        </Button>
        <div className="text-sm text-gray-500 flex items-center">
          <CheckCircle className="w-4 h-4 mr-1" />
          Réconciliation terminée avec succès
        </div>
      </div>
    </div>
  );
}
