# Notes App

## Description
Application de prise de notes. Projet de démonstration pour apprendre Claude Code.

## Stack technique
- React 19 + TypeScript
- Vite pour le build
- Tailwind CSS pour le style
- localStorage pour la persistance des données
- Vitest + Testing Library pour les tests

## Méthodologie
- TDD (Test Driven Development) : écrire les tests AVANT l'implémentation
- Cycle : Red (test échoue) → Green (implémentation minimale) → Refactor

## Conventions de code
- Composants fonctionnels uniquement
- Nommage des fichiers : PascalCase pour les composants, camelCase pour le reste
- Types dans src/types/
- Hooks personnalisés dans src/hooks/
- Logique métier dans src/services/
- Tests dans __tests__/ à côté des fichiers testés
- Pas de any en TypeScript, typage strict
- Utiliser les early returns pour la lisibilité

## Commandes
- npm run dev : lancer le serveur de développement (port 5173)
- npm run build : build de production
- npm run lint : vérification ESLint
- npm run test : lancer les tests Vitest
- npm run test:watch : lancer les tests en mode watch

## Structure actuelle
src/
├── components/    # Composants React
├── hooks/         # Hooks personnalisés
│   └── __tests__/ # Tests des hooks
├── services/      # Logique métier
│   └── __tests__/ # Tests des services
├── types/         # Définitions TypeScript
├── App.tsx        # Composant racine
├── main.tsx       # Point d'entrée
├── setupTests.ts  # Configuration Vitest
└── index.css      # Styles Tailwind