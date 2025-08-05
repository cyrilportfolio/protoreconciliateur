
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '../components/theme-provider';
import { LanguageProvider } from '../contexts/language-context';
import { ReconciliationProvider } from '../contexts/reconciliation-context';
import { Toaster } from '../components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Réconciliation Bancaire | Bank Reconciliation',
  description: 'Solution professionnelle de rapprochement comptable pour le Luxembourg',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <ReconciliationProvider>
              <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
                {children}
              </div>
              <Toaster />
            </ReconciliationProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
