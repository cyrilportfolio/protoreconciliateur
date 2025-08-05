
'use client';

import { Building2, ArrowRight, Zap, Settings, FileDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { LanguageSelector } from '../components/language-selector';
import { useLanguage } from '../contexts/language-context';
import { useReconciliation } from '../contexts/reconciliation-context';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const { t } = useLanguage();
  const { setCurrentStep } = useReconciliation();
  const router = useRouter();

  const handleStartDemo = () => {
    setCurrentStep(1);
    router.push('/reconciliation');
  };

  const features = [
    {
      icon: Zap,
      title: t.home.features.automated,
      description: 'Algorithmes de matching automatisé avec correspondance exacte et floue'
    },
    {
      icon: Settings,
      title: t.home.features.algorithms,
      description: 'Matching par ID/référence, montant exact et correspondance approximative'
    },
    {
      icon: FileDown,
      title: t.home.features.exports,
      description: 'Exports PDF, CSV et Excel pour intégration comptable complète'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">ReconciliBank</h1>
            </div>
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            {t.home.title}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {t.home.description}
          </p>
          <Button 
            onClick={handleStartDemo}
            size="lg" 
            className="text-lg px-8 py-4 bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {t.home.startDemo}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-sm">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Démonstration Interactive
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Explorez toutes les fonctionnalités avec un jeu de données réaliste de 30 écritures comptables
          </p>
          <Button 
            onClick={handleStartDemo}
            variant="secondary" 
            size="lg"
            className="text-lg px-8 py-4 bg-white text-blue-600 hover:bg-gray-50 shadow-lg"
          >
            Commencer la Démonstration
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-400">
            © 2024 ReconciliBank - Solution de réconciliation bancaire professionnelle
          </p>
        </div>
      </footer>
    </div>
  );
}
