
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

## 🚀 Mode opératoire

### 1. Préparation de l'environnement

- Se positionner dans le dossier `annuaire_V1`
- Ouvrir l'IDE et votre assistant IA de manière à ce qu'ils **ne voient pas les fichiers du niveau supérieur**
- Lancer l'application et vérifier que tout fonctionne (voir indications dans le README)

### 2. Contraintes fonctionnelles et techniques

Consulter le dossier `ressources` qui contient les **éléments fonctionnels et techniques imposés**.

### 3. Processus de développement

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

#### Étape 3 : User Story détaillée
- Faire un prompt pour créer `US_Detailled_SEARCH.md` incluant :
  - Les **edge cases**
  - Les **tests d'acceptance**
  - Tout élément pertinent pour une US complète
- Itérer jusqu'à être satisfait du résultat

#### Étape 4 : Plan d'implémentation
- Faire un prompt pour créer, à partir de `US_Detailled_SEARCH.md`, un plan d'implémentation : `US_ImplemPlan_SEARCH.md`
- Le plan doit indiquer :
  - Ce qui va être modifié
  - Comment (avec potentiellement des extraits de code)
  - Les tests prévus
- Vérifier que les tests sont bien inclus, sinon les demander
- Itérer jusqu'à être satisfait du résultat

#### Étape 5 : Implémentation
- Lancer l'agent IA sur le codage
- Observer le travail de l'agent

#### Étape 6 : Vérification et débrief
- Examiner le code produit
- Lancer l'application
- Discuter des résultats et de l'approche

---

## 📚 Approche recommandée

Appliquer l'**approche présentée dans la formation** en suivant scrupuleusement les étapes ci-dessus pour garantir un développement maîtrisé et de qualité.