
'use client';

import { useState } from 'react';
import { Upload, FileText, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useLanguage } from '../../contexts/language-context';
import { useReconciliation } from '../../contexts/reconciliation-context';
import { generateDemoData } from '../../lib/demo-data-generator';
import { toast } from '../../hooks/use-toast';

export function Step1FileLoading() {
  const { t } = useLanguage();
  const { setLedgerData, setBankData, setCurrentStep } = useReconciliation();
  const [filesLoaded, setFilesLoaded] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateDemo = async () => {
    setIsGenerating(true);
    
    try {
      // Simulation d'un délai de génération
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const { ledgerEntries, bankEntries } = generateDemoData();
      
      setLedgerData(ledgerEntries);
      setBankData(bankEntries);
      setFilesLoaded(true);
      
      toast({
        title: t.common.success,
        description: `Données générées: ${ledgerEntries.length} écritures comptables, ${bankEntries.length} opérations bancaires`,
      });
    } catch (error) {
      toast({
        title: t.common.error,
        description: "Erreur lors de la génération des données",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNext = () => {
    if (filesLoaded) {
      setCurrentStep(2);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {t.step1.title}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {t.step1.subtitle}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* File Upload Section */}
        <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              {t.step1.uploadFiles}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Ledger File Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                {t.step1.ledgerFile}
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 mb-1">
                  {t.step1.dragDrop}
                </p>
                <p className="text-xs text-gray-400">
                  {t.step1.fileFormat}: {t.step1.ledgerFormat}
                </p>
              </div>
            </div>

            {/* Bank File Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                {t.step1.bankFile}
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 mb-1">
                  {t.step1.dragDrop}
                </p>
                <p className="text-xs text-gray-400">
                  {t.step1.fileFormat}: {t.step1.bankFormat}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Demo Generation Section */}
        <Card className="border-blue-200 bg-blue-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Zap className="w-5 h-5" />
              {t.step1.generateDemo}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Générez automatiquement un jeu de données réaliste avec:
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  30 écritures comptables luxembourgeoises
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Taux de réconciliation de 80%
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Frais bancaires et erreurs de saisie réalistes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Données en EUR conformes au marché luxembourgeois
                </li>
              </ul>
            </div>

            <Button 
              onClick={handleGenerateDemo}
              disabled={isGenerating}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Génération en cours...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  {t.step1.generateDemo}
                </>
              )}
            </Button>

            {filesLoaded && (
              <div className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">
                  {t.step1.validation.success}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <div className="flex justify-end">
        <Button 
          onClick={handleNext}
          disabled={!filesLoaded}
          size="lg"
          className="px-8"
        >
          {t.navigation.next}
        </Button>
      </div>
    </div>
  );
}
