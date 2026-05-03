# Étape 2 — Planifier l'implémentation

**Skill :** `superpowers:writing-plans`

---

## Contexte

Vous avez une spec validée à l'issue de l'étape précédente. Avant de coder quoi que ce soit, l'agent va produire un **plan d'implémentation** : une liste de tâches ordonnées, avec pour chacune les fichiers concernés et les tests prévus.

Le plan est votre contrat avec l'agent. Une fois approuvé, l'agent s'y tiendra à l'étape suivante.

---

## Ce que vous devez faire

Demandez à l'agent de créer un plan d'implémentation à partir de la spec validée. Le skill `superpowers:writing-plans` doit se déclencher automatiquement.

---

## Ce qu'on attend en sortie

Un plan technique (que l'agent proposera de sauvegarder) contenant :

- La liste des **fichiers à créer ou modifier** avec leur responsabilité précise
- Les **tests prévus** pour chaque composant, avant l'implémentation (TDD)
- L'**ordre d'exécution** des tâches avec les dépendances explicites
- Des tâches suffisamment **petites et vérifiables** indépendamment

---

## Questions pour évaluer votre plan avant de passer à l'étape suivante

- Chaque user story de la spec a-t-elle au moins une tâche correspondante dans le plan ?
- Les tests sont-ils décrits **avant** l'implémentation pour chaque tâche ?
- L'ordre des tâches respecte-t-il les dépendances (ex : le modèle de données avant l'API, l'API avant le frontend) ?
- Y a-t-il des tâches trop vagues ("implémenter le backend") qui devraient être découpées ?
- Le plan couvre-t-il le backend (API `/api/people`) ET le frontend (page de recherche + filtrage) ?

---

> *Bloqué ou incertain sur ce qu'un bon plan doit contenir ? → [hints.md](./hints.md)*
