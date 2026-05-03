# Étape 1 — Brainstormer la spec

**Skill :** `superpowers:brainstorming`

---

## Contexte

Vous avez à disposition un fichier de spécifications fonctionnelles :
`annuaire_V1/ressources/instructions.txt`

Il décrit les comportements attendus de l'application à implémenter. Votre objectif dans cette étape est de transformer ces instructions brutes en une **spec structurée**, validée par vous, avant de toucher à quoi que ce soit dans le code.

---

## Ce que vous devez faire

Ouvrez votre agent IA sur le dossier `annuaire_V1/`. Le skill `superpowers:brainstorming` doit se déclencher automatiquement dès que vous décrivez ce que vous voulez construire.

Donnez à l'agent le contenu de `ressources/instructions.txt` comme point de départ et engagez le dialogue pour construire la spec.

---

## Ce qu'on attend en sortie

Un fichier de spec (que l'agent proposera de sauvegarder) contenant :

- Des **user stories** couvrant tous les comportements décrits dans `instructions.txt`
- Les **edge cases** : que se passe-t-il avec des entrées vides, des caractères spéciaux, aucun résultat, une donnée manquante ?
- Des **critères de succès mesurables** : comment saurez-vous que c'est implémenté correctement ?
- Le **périmètre explicite** : ce qui est inclus dans cette itération, et ce qui est exclu

---

## Questions pour évaluer votre spec avant de passer à l'étape suivante

- Tous les comportements décrits dans `instructions.txt` sont-ils couverts par au moins une user story ?
- Les edge cases couvrent-ils les cas non décrits mais prévisibles ?
- Les critères de succès sont-ils vérifiables concrètement (testables) ?
- Le périmètre exclut-il explicitement la récupération des photos (mentionnée dans les instructions comme hors-scope) ?
- Avez-vous relu la spec et approuvé chaque section avant que l'agent ne passe à la suite ?

---

> *Bloqué ou incertain sur ce que doit contenir la spec ? → [hints.md](./hints.md)*
