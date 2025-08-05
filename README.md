# Application de Réconciliation Bancaire

Cette application web a été conçue pour simplifier et automatiser le processus de réconciliation bancaire. Elle permet aux utilisateurs de charger des relevés bancaires et des journaux de transactions, de les comparer et d'identifier les écarts de manière efficace.

## ✨ Fonctionnalités

*   **Chargement de fichiers :** Importez facilement vos relevés bancaires et vos fichiers de transactions (CSV, etc.).
*   **Processus de réconciliation guidé :** Une interface en plusieurs étapes pour vous guider tout au long du processus.
*   **Algorithmes de rapprochement intelligents :** Identifiez automatiquement les correspondances et les écarts.
*   **Visualisation des résultats :** Des graphiques et des tableaux clairs pour présenter les résultats de la réconciliation.
*   **Export des résultats :** Exportez le rapport de réconciliation pour vos archives.
*   **Thème clair / sombre :** Changez de thème pour un meilleur confort visuel.
*   **Support multilingue :** L'interface est disponible en plusieurs langues.

## 🛠️ Technologies utilisées

*   **Framework :** [Next.js](https://nextjs.org/)
*   **Langage :** [TypeScript](https://www.typescriptlang.org/)
*   **Style :** [Tailwind CSS](https://tailwindcss.com/)
*   **Composants UI :** [Shadcn/ui](https://ui.shadcn.com/)
*   **Base de données (ORM) :** [Prisma](https://www.prisma.io/)
*   **Gestionnaire de paquets :** [Yarn](https://yarnpkg.com/)

## 🚀 Démarrage rapide

Suivez ces instructions pour lancer l'application en local sur votre machine.

### Prérequis

Assurez-vous d'avoir les outils suivants installés :
*   [Node.js](https://nodejs.org/) (version 18.x ou supérieure)
*   [Yarn](https://yarnpkg.com/getting-started/install)

### Installation

1.  Clonez le dépôt sur votre machine :
    ```sh
    git clone https://github.com/cyrilporfolio/protoreconciliateur
    ```
2.  Naviguez dans le répertoire du projet :
    ```sh
    cd reconciliation_bancaire/app
    ```
3.  Installez les dépendances du projet :
    ```sh
    yarn install
    ```
4.  Configurez vos variables d'environnement. Copiez le fichier `.env.example` (s'il existe) en `.env` et remplissez les valeurs nécessaires, notamment pour la connexion à la base de données.
    ```sh
    cp .env.example .env
    ```
5.  Appliquez les migrations de la base de données avec Prisma :
    ```sh
    npx prisma migrate dev
    ```

### Lancement de l'application

Une fois l'installation terminée, lancez le serveur de développement :

```sh
yarn dev
```

Ouvrez votre navigateur et allez à l'adresse [http://localhost:3000](http://localhost:3000) pour voir l'application.


### Screenshots

### Landing Page
![Landing Page](public/1%20rec%20b.png)

### Reconciliation Interface
![Reconciliation Interface](public/2%20rec%20b.png)

