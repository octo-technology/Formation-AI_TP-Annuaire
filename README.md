
# TP Annuaire - Développement maîtrisé par agent IA

## 📋 Présentation

Ce repository contient un TP destiné à expérimenter le **développement maîtrisé par agent** en opposition au _vibe coding_.

### Application

Une application fonctionnelle de type **annuaire interne d'entreprise** (similaire à AskBob chez OCTO), composée de :
- Un frontend
- Un backend
- Une page d'accueil

> ℹ️ La version `annuaire_V1` contient l'application "vide" de départ.  
> Le fonctionnement détaillé de l'application est indiqué dans le README du projet.

---

## 🎯 Objectif du TP

Créer une **page de recherche** avec une liste déroulante de recherche (autocomplete) qui se remplit dynamiquement dès que quelques lettres sont saisies.

---


### 1. Préparation de l'environnement

- Se positionner dans le dossier `annuaire_V1`
- Ouvrir l'IDE et votre assistant IA de manière à ce qu'ils **ne voient pas les fichiers du niveau supérieur**
- Lancer l'application et vérifier que tout fonctionne (voir indications dans le README)

### 2. Contraintes fonctionnelles et techniques

Consulter le dossier `ressources` qui contient les **éléments fonctionnels et techniques imposés**. 

### 3. Déroulement du TP

Appliquer l'**approche présentée dans la formation** en suivant autant que possible (le LLM réserve parfois des surprises) les étapes ci-dessous pour garantir un développement maîtrisé.


#### Étape 1 : Initialisation du contexte
```bash
/init
```
- Exécuter la commande `/init` pour initialiser le contexte de l'application dans le fichier `agents.md` (ou équivalent)
- Lire le fichier généré pour comprendre le contexte
- Le modifier si nécessaire

#### Étape 2 : Rédaction de la User Story fonctionnelle
- Faire un prompt pour demander la rédaction d'une user story fonctionnelle
- Relire et itérer sur le contenu
- Enregistrer le résultat dans `US_SEARCH.md`

Exemple de prompt : "je veux créer la page de recherche de personnes dans l'annuaire et l'affichage de la page signalétique. Commence à m'écrire une spécification FONCTIONNELLE  qui explique cette fonctionnalité.. Les détails connus sont dans instructions.txt. Enregistre dans SPEC_FUNC.md


#### Étape 4 : Plan d'implémentation
-Faire un prompt poru créer un plan d'implémentation.

Exemple de prompt : "A partir de la spécification, écrit moi le plan d'implémentation que tu proposes dans un point "md". S'il y a des choix à clarifier pose moi des questions"


#### Étape 5 : Implémentation
- Relire le plan d'implémentation
- Demander à l'IA d'implémenter la première "phase" (ou étape suivant comment il l'a nommé)

#### Étape 6 : Vérification et débrief
- Examiner le code produit
- Lancer l'application
- Discuter des résultats et de l'approche

---


