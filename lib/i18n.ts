
export const translations = {
  fr: {
    // Navigation et étapes
    stepIndicator: {
      step1: "Chargement des Fichiers",
      step2: "Traitement",
      step3: "Résultats"
    },
    navigation: {
      language: "Langue",
      home: "Accueil",
      back: "Retour",
      next: "Suivant",
      finish: "Terminer"
    },
    
    // Page d'accueil
    home: {
      title: "Réconciliation Bancaire",
      subtitle: "Solution professionnelle de rapprochement comptable",
      description: "Automatisez vos processus de réconciliation avec des algorithmes avancés de matching exact et flou",
      startDemo: "Démarrer la Démonstration",
      features: {
        automated: "Traitement Automatisé",
        algorithms: "Algorithmes Avancés", 
        exports: "Exports Multiples"
      }
    },

    // Étape 1 - Chargement
    step1: {
      title: "Chargement des Données",
      subtitle: "Importez vos fichiers comptables ou générez des données de démonstration",
      ledgerFile: "Registre Comptable (CSV)",
      bankFile: "Relevé Bancaire (CSV)",
      generateDemo: "Générer Données de Démonstration",
      uploadFiles: "Télécharger Fichiers",
      dragDrop: "Glissez vos fichiers CSV ici ou cliquez pour sélectionner",
      fileFormat: "Format attendu",
      ledgerFormat: "ID, Date, Référence, Libellé, Débit, Crédit, Devise",
      bankFormat: "ID_Banque, Date_Op, Description, Montant, Devise",
      validation: {
        success: "Fichiers validés avec succès",
        error: "Erreur de validation des fichiers",
        currency: "Incohérence de devise détectée"
      }
    },

    // Étape 2 - Traitement  
    step2: {
      title: "Traitement en Cours",
      subtitle: "Application des algorithmes de réconciliation",
      processing: "Traitement des données...",
      exactMatch: "Correspondance exacte (ID/Référence)",
      fuzzyMatch: "Matching flou (±0.5% montant, ±3j date)",
      progress: "Progression",
      completed: "Traitement terminé"
    },

    // Étape 3 - Résultats
    step3: {
      title: "Résultats de la Réconciliation",
      subtitle: "Analyse détaillée des correspondances et écarts",
      kpis: {
        matchingRate: "Taux de Correspondance",
        totalVariance: "Écart Total",
        processedEntries: "Écritures Traitées"
      },
      categories: {
        matched: "Écritures Réconciliées",
        unmatchedLedger: "Non-appariées Registre",
        unmatchedBank: "Non-appariées Banque", 
        partialMatches: "Correspondances Partielles"
      },
      exports: {
        title: "Exports",
        pdf: "Rapport PDF",
        csv: "Bilan CSV",
        excel: "Journal Excel"
      },
      newReconciliation: "Nouvelle Réconciliation"
    },

    // Messages généraux
    common: {
      loading: "Chargement...",
      error: "Erreur",
      success: "Succès",
      cancel: "Annuler",
      confirm: "Confirmer",
      date: "Date",
      reference: "Référence", 
      description: "Description",
      amount: "Montant",
      currency: "Devise",
      status: "Statut"
    }
  },
  
  en: {
    // Navigation and steps
    stepIndicator: {
      step1: "File Loading",
      step2: "Processing", 
      step3: "Results"
    },
    navigation: {
      language: "Language",
      home: "Home",
      back: "Back",
      next: "Next", 
      finish: "Finish"
    },

    // Home page
    home: {
      title: "Bank Reconciliation",
      subtitle: "Professional accounting reconciliation solution",
      description: "Automate your reconciliation processes with advanced exact and fuzzy matching algorithms",
      startDemo: "Start Demonstration",
      features: {
        automated: "Automated Processing",
        algorithms: "Advanced Algorithms",
        exports: "Multiple Exports"
      }
    },

    // Step 1 - Loading
    step1: {
      title: "Data Loading",
      subtitle: "Import your accounting files or generate demonstration data",
      ledgerFile: "Company Ledger (CSV)",
      bankFile: "Bank Statement (CSV)",
      generateDemo: "Generate Demo Data",
      uploadFiles: "Upload Files",
      dragDrop: "Drag your CSV files here or click to select",
      fileFormat: "Expected format",
      ledgerFormat: "ID, Date, Reference, Description, Debit, Credit, Currency",
      bankFormat: "Bank_ID, Op_Date, Description, Amount, Currency",
      validation: {
        success: "Files validated successfully",
        error: "File validation error",
        currency: "Currency inconsistency detected"
      }
    },

    // Step 2 - Processing
    step2: {
      title: "Processing in Progress",
      subtitle: "Applying reconciliation algorithms",
      processing: "Processing data...",
      exactMatch: "Exact match (ID/Reference)",
      fuzzyMatch: "Fuzzy matching (±0.5% amount, ±3d date)",
      progress: "Progress",
      completed: "Processing completed"
    },

    // Step 3 - Results
    step3: {
      title: "Reconciliation Results",
      subtitle: "Detailed analysis of matches and variances",
      kpis: {
        matchingRate: "Matching Rate",
        totalVariance: "Total Variance",
        processedEntries: "Processed Entries"
      },
      categories: {
        matched: "Reconciled Entries",
        unmatchedLedger: "Unmatched Ledger",
        unmatchedBank: "Unmatched Bank",
        partialMatches: "Partial Matches"
      },
      exports: {
        title: "Exports",
        pdf: "PDF Report",
        csv: "CSV Summary",
        excel: "Excel Journal"
      },
      newReconciliation: "New Reconciliation"
    },

    // Common messages
    common: {
      loading: "Loading...",
      error: "Error",
      success: "Success",
      cancel: "Cancel",
      confirm: "Confirm",
      date: "Date",
      reference: "Reference",
      description: "Description", 
      amount: "Amount",
      currency: "Currency",
      status: "Status"
    }
  }
};

export type Language = keyof typeof translations;
export type TranslationKeys = typeof translations.fr;
