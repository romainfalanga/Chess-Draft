# ♟️ Chess Revolution - Placement Stratégique

## 🎯 Aperçu du Projet

Une variante d'échecs révolutionnaire qui réinvente le jeu classique avec une **phase de placement stratégique innovante**. Chaque partie commence par une phase où les joueurs construisent leur propre configuration de première rangée, créant ainsi des ouvertures infinies et imprévisibles.

## ✨ Fonctionnalités Complètes

### Phase 1 - Placement Stratégique ♔
- ✅ Les pions sont pré-placés (2ème et 7ème rangée)
- ✅ Les joueurs alternent pour placer leurs 8 pièces principales sur la 1ère rangée
- ✅ Interface drag & drop intuitive avec validation visuelle
- ✅ Configuration libre : créez votre propre stratégie d'ouverture

### Phase 2 - Jeu Classique ♟️
- ✅ Toutes les règles classiques des échecs
- ✅ Mouvements validés pour toutes les pièces (roi, reine, tours, fous, cavaliers, pions)
- ✅ Promotion automatique des pions en dame
- ✅ Détection d'échec et mat
- ✅ Capture de pièces

### Modes de Jeu 🎮
- ✅ **Joueur vs Joueur** : Deux joueurs sur le même appareil
- ✅ **Joueur vs IA** : 3 niveaux de difficulté
  - 🌱 **Facile** : Configuration et mouvements aléatoires
  - 🎲 **Moyen** : Préférence pour les captures
  - 🔥 **Difficile** : Configuration classique + contrôle du centre + priorisation des captures

### Système de Temps ⏱️
- ✅ Choix de temps : **3 / 5 / 10 / 15 minutes** par joueur
- ✅ Chronomètres individuels démarrant dès le placement
- ✅ Indicateurs visuels d'urgence (< 30s : warning, < 10s : critique)
- ✅ Victoire automatique au temps écoulé

### Interface & Design 🎨
- ✅ Design moderne inspiré de chess.com
- ✅ Dégradés ultra stylés (purple/blue)
- ✅ Animations fluides et effets hover
- ✅ Interface responsive (mobile/tablette/desktop)
- ✅ Symboles Unicode pour les pièces
- ✅ Historique des coups avec notation
- ✅ Feedback visuel des coups valides

## 🚀 URLs & Accès

### 🌐 URL de Production (Sandbox)
**https://3000-ig1ljs35pd6ee9uxiilus-b237eb32.sandbox.novita.ai**

### 📱 Utilisation
1. Ouvrez l'URL ci-dessus dans votre navigateur
2. Choisissez votre mode de jeu (PvP ou vs IA)
3. Sélectionnez le temps de jeu (3/5/10/15 min)
4. Si IA : choisissez la difficulté
5. Lancez la partie et profitez !

## 🏗️ Architecture Technique

### Stack Technologique
- **Backend** : Hono (framework edge-first ultra léger)
- **Frontend** : HTML5 + CSS3 + JavaScript Vanilla
- **Déploiement** : Cloudflare Pages (edge runtime)
- **Style** : CSS moderne avec variables, gradients, animations
- **Gestion de processus** : PM2

### Structure du Projet
```
webapp/
├── src/
│   └── index.tsx          # Backend Hono
├── public/
│   └── static/
│       ├── chess.js       # Logique complète du jeu
│       └── styles.css     # Styles ultra modernes
├── dist/                  # Build output
├── ecosystem.config.cjs   # Configuration PM2
├── wrangler.jsonc         # Config Cloudflare
└── package.json
```

### Logique du Jeu (chess.js)
- **ChessGame Class** : Gestion complète de l'état du jeu
- **Validation des mouvements** : Toutes les pièces respectent les règles classiques
- **IA avec 3 niveaux** : Algorithme de sélection de coups adaptatif
- **Système de timer** : Gestion temps réel avec intervals
- **Historique** : Enregistrement et affichage des coups

## 📊 État d'Avancement

### ✅ Fonctionnalités Complétées
- [x] Phase de placement stratégique (alternance joueurs)
- [x] Validation complète des mouvements échecs
- [x] Mode Joueur vs Joueur
- [x] Mode Joueur vs IA (3 niveaux)
- [x] Système de chronomètres individuels
- [x] Historique des coups
- [x] Design moderne avec dégradés
- [x] Interface responsive
- [x] Détection échec et mat
- [x] Promotion des pions

### 🚧 Fonctionnalités Non Implémentées (Futures)
- [ ] Multijoueur en ligne (invite par lien)
- [ ] Sauvegarde/chargement de partie
- [ ] Fonction "annuler coup"
- [ ] Roque (castling)
- [ ] Prise en passant
- [ ] Pat (stalemate) détection
- [ ] Statistiques et classement
- [ ] Replay de partie
- [ ] Thèmes de couleurs personnalisables

## 🎯 Prochaines Étapes Recommandées

1. **Test approfondi** : Jouer plusieurs parties pour détecter les bugs
2. **Amélioration IA** : Implémenter minimax pour une IA plus forte
3. **Multijoueur** : Intégrer Supabase Realtime pour le jeu en ligne
4. **Règles avancées** : Ajouter roque et prise en passant
5. **Détection pat** : Implémenter la détection de match nul
6. **Sauvegarde** : Utiliser localStorage pour sauvegarder l'état
7. **Mobile UX** : Optimiser encore plus pour mobile/tactile
8. **Tutoriel** : Ajouter un guide interactif pour les nouveaux joueurs

## 🛠️ Développement Local

### Commandes Disponibles
```bash
# Build du projet
npm run build

# Démarrage développement (sandbox)
npm run dev:sandbox

# Nettoyer le port
npm run clean-port

# Tester le serveur
npm run test

# Déploiement Cloudflare
npm run deploy:prod
```

### Redémarrage du Serveur
```bash
# Avec PM2
pm2 restart webapp

# Ou nettoyer et redémarrer
fuser -k 3000/tcp && cd /home/user/webapp && npm run build && pm2 restart webapp
```

## 📝 Notes Techniques

- **Timer démarre dès le placement** : Le temps s'écoule même pendant la phase de configuration
- **IA placement** : L'IA place toutes ses pièces automatiquement en séquence animée
- **Pas de backend persistant** : Tout en mémoire côté client (ChessGame class)
- **Responsive design** : Adapté mobile, tablette, desktop
- **Unicode pieces** : Pas d'images, symboles natifs pour performance

## 🎨 Design Inspiration

Le design s'inspire de chess.com avec :
- Couleurs base : vert (#769656) et beige (#eeeed2) pour l'échiquier
- Dégradés modernes : purple/blue pour l'interface
- Effets glassmorphism (backdrop-filter)
- Animations douces et fluides
- Typographie moderne (Segoe UI)

## 🏆 Philosophie du Jeu

> "Chaque partie est unique, chaque placement raconte une histoire. Chess Revolution transforme l'ouverture d'une science en un art."

La variante ajoute une dimension créative au jeu d'échecs traditionnel, forçant les joueurs à penser différemment dès le premier mouvement et à s'adapter continuellement à des configurations jamais vues auparavant.

---

**Développé avec ❤️ par Romain - Génération Z style, poésie digitale**

**Dernière mise à jour** : 2025-11-21
**Statut** : ✅ Version 1.0 - Fonctionnel et déployé
