
'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Clock, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { useLanguage } from '../../contexts/language-context';
import { useReconciliation } from '../../contexts/reconciliation-context';
import { ReconciliationEngine, calculateReconciliationStats } from '../../lib/reconciliation-algorithms';

export function Step2Processing() {
  const { t } = useLanguage();
  const {
    ledgerData,
    bankData,
    setReconciliationResults,
    setStats,
    setCurrentStep,
    processingProgress,
    setProcessingProgress,
    isProcessing,
    setIsProcessing
  } = useReconciliation();

  const [currentAlgorithm, setCurrentAlgorithm] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (ledgerData.length > 0 && bankData.length > 0 && !isProcessing && !isCompleted) {
      startReconciliation();
    }
  }, [ledgerData, bankData]);

  const startReconciliation = async () => {
    setIsProcessing(true);
    setProcessingProgress(0);

    try {
      const engine = new ReconciliationEngine(ledgerData, bankData);

      // Simulation des étapes avec messages
      setCurrentAlgorithm(t.step2.exactMatch);
      await new Promise(resolve => setTimeout(resolve, 800));

      const results = await engine.processReconciliation((progress) => {
        setProcessingProgress(progress);
        
        if (progress <= 33) {
          setCurrentAlgorithm(t.step2.exactMatch);
        } else if (progress <= 66) {
          setCurrentAlgorithm('Correspondance exacte par montant');
        } else {
          setCurrentAlgorithm(t.step2.fuzzyMatch);
        }
      });

      const stats = calculateReconciliationStats(ledgerData, bankData, results);

      setReconciliationResults(results);
      setStats(stats);
      setCurrentAlgorithm(t.step2.completed);
      setIsCompleted(true);

      // Attendre un peu avant de passer à l'étape suivante
      setTimeout(() => {
        setCurrentStep(3);
      }, 2000);

    } catch (error) {
      console.error('Erreur lors de la réconciliation:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusIcon = () => {
    if (isCompleted) {
      return <CheckCircle className="w-8 h-8 text-green-500" />;
    }
    return <Clock className="w-8 h-8 text-blue-500" />;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {t.step2.title}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {t.step2.subtitle}
        </p>
      </div>

      {/* Processing Card */}
      <div className="max-w-2xl mx-auto">
        <Card className="border-blue-200 bg-blue-50/30">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              {getStatusIcon()}
            </div>
            <CardTitle className="text-xl">
              {isCompleted ? t.step2.completed : t.step2.processing}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{t.step2.progress}</span>
                <span>{processingProgress}%</span>
              </div>
              <Progress value={processingProgress} className="h-3" />
            </div>

            {/* Current Algorithm */}
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Algorithme en cours:</p>
              <p className="font-medium text-gray-700 flex items-center justify-center gap-2">
                {!isCompleted && (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500" />
                )}
                {currentAlgorithm}
              </p>
            </div>

            {/* Algorithm Steps */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  processingProgress > 0 ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {processingProgress > 0 && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-sm font-medium">1. Correspondance exacte ID/Référence</span>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  processingProgress > 33 ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {processingProgress > 33 && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-sm font-medium">2. Correspondance exacte par montant</span>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  processingProgress > 66 ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {processingProgress > 66 && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-sm font-medium">3. Matching flou (±0.5% montant, ±3j date)</span>
              </div>
            </div>

            {isCompleted && (
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="font-medium text-green-700">
                  Réconciliation terminée avec succès
                </p>
                <p className="text-sm text-green-600 mt-1">
                  Redirection vers les résultats...
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
