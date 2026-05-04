# TP Annuaire — Développement maîtrisé par agent IA

## Pourquoi ce TP ?

Le **vibe coding** consiste à donner une idée vague à un agent et à espérer que le résultat soit bon. Ça fonctionne
parfois. Ça échoue souvent dès que le problème est légèrement complexe.

Ce TP explore une alternative : le **développement maîtrisé par agent**. L'agent exécute, vous pilotez. Vous définissez
la spec, validez le plan, observez l'implémentation, et vérifiez le résultat. L'agent fait le travail répétitif — vous
gardez le contrôle sur ce qui compte.

---

## L'application

Un **annuaire interne d'entreprise** (inspiré d'AskBob chez OCTO Technology) — frontend React, backend
Node.js/TypeScript.

Le dossier `annuaire_V1/` contient l'application de départ. Votre objectif : implémenter la fonctionnalité de recherche
de personnes décrite dans `annuaire_V1/ressources/instructions.txt`.

---

## Prérequis

Avant de commencer, assurez-vous que votre environnement est opérationnel.

→ **[SETUP.md](./SETUP.md)** — Installation Node.js, npm, et Superpowers (Claude Code, Cursor, VS Code)

---

## Le workflow Superpowers en 4 étapes

Ce TP suit le workflow Superpowers dans l'ordre. Chaque étape correspond à un skill que votre agent invoquera
automatiquement si vous l'avez bien installé.

### Étape 1 — Comprendre et brainstormer

**Skill :** `superpowers:brainstorming`

Ouvrez votre agent IA sur le dossier `annuaire_V1/`. Donnez-lui le fichier `ressources/instructions.txt` comme point de
départ. Le skill `brainstorming` doit se déclencher et vous guider pour construire une spec structurée avec user
stories, edge cases et critères de succès.

**Ce que vous obtenez en sortie :** un fichier de spec validé, que vous aurez relu et approuvé avant de passer à l'étape
suivante.

**Consignes détaillées :** [workshop-instructions/01-brainstorm.md](workshop-instructions/01-brainstorm.md)

---

### Étape 2 — Planifier l'implémentation

**Skill :** `superpowers:writing-plans`

À partir de la spec validée, demandez à l'agent de créer un plan d'implémentation. Le plan doit détailler les fichiers à
créer ou modifier, les tests prévus, et l'ordre d'exécution.

**Ce que vous obtenez en sortie :** un plan technique que vous aurez relu et approuvé avant de passer à l'étape
suivante.

**Consignes détaillées :** [workshop-instructions/02-plan.md](workshop-instructions/02-plan.md)

---

### Étape 3 — Implémenter avec contrôle

**Skills :** `superpowers:executing-plans` + `superpowers:test-driven-development`

L'agent exécute le plan tâche par tâche. Vous restez aux commandes : observez, intervenez si nécessaire, vérifiez les
checkpoints.

**Ce que vous obtenez en sortie :** une implémentation avec tests passants, correspondant au plan validé.

**Consignes détaillées :** [workshop-instructions/03-implement.md](workshop-instructions/03-implement.md)

---

### Étape 4 — Valider et conclure

**Skill :** `superpowers:verification-before-completion`

Lancez l'application, testez les scénarios issus de votre spec, et faites le débrief : qu'est-ce que l'approche
maîtrisée a changé concrètement par rapport au vibe coding ?

**Ce que vous obtenez en sortie :** la confirmation que l'implémentation correspond à la spec, et une compréhension
concrète de ce que le développement maîtrisé change par rapport au vibe coding.

**Consignes détaillées :** [workshop-instructions/04-verify.md](workshop-instructions/04-verify.md)

---

## Structure du repository

```
tp-annuaire/
├── README.md                            ← ce fichier
├── SETUP.md                             ← installation de l'environnement
├── workshop-instructions/               ← consignes étape par étape
├── annuaire_V1/                         ← application de départ (votre terrain de jeu)
│   ├── ressources/                     ← specs fonctionnelles et visuelles (votre input)
└── annuaire_VF/                         ← version finale de référence (ne pas ouvrir avant la fin !)
```
