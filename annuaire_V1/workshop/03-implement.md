# Étape 3 — Implémenter avec contrôle

**Skills :** `superpowers:executing-plans` + `superpowers:test-driven-development`

---

## Contexte

Vous avez un plan validé. L'agent va maintenant l'exécuter tâche par tâche. Votre rôle n'est pas de regarder — c'est de **piloter** : vérifier chaque checkpoint, intervenir si l'agent dévie, et approuver avant de passer à la tâche suivante.

---

## Ce que vous devez faire

Lancez l'exécution du plan. Les skills `superpowers:executing-plans` et `superpowers:test-driven-development` doivent se déclencher automatiquement et imposer le cycle RED → GREEN → REFACTOR pour chaque tâche.

---

## Ce que vous obtenez en sortie

- Une implémentation complète avec **tests passants** pour chaque composant
- Le cycle RED → GREEN observable sur chaque tâche
- Un code qui correspond au plan validé — pas de fichiers non prévus, pas de fonctionnalités ajoutées

---

## Comment observer et piloter

À chaque checkpoint (fin de tâche), vérifiez :

1. **Le test a-t-il été écrit avant le code ?** Si l'agent a codé sans écrire le test d'abord, c'est un écart au plan — faites-le corriger.
2. **Les tests passent-ils ?** Ne laissez pas l'agent passer à la tâche suivante avec des tests en échec.
3. **Le code correspond-il à ce que le plan décrivait ?** Si l'agent a créé des fichiers non prévus ou modifié des fichiers hors scope, interrogez-le.
4. **Le code est-il compréhensible ?** Vous devez pouvoir expliquer ce que fait chaque fichier créé.

---

## Quand intervenir

Intervenez si vous observez :
- L'agent écrit du code sans avoir écrit de test d'abord
- L'agent invente des fonctionnalités non présentes dans la spec
- Les tests passent mais le comportement dans le navigateur ne correspond pas à la spec
- L'agent "saute" une tâche du plan

---

## Questions pour évaluer l'implémentation avant de passer à l'étape suivante

- Tous les tests écrits passent-ils ?
- L'application se lance-t-elle sans erreur ?
- Chaque tâche du plan est-elle marquée comme complétée ?
- Avez-vous pu observer le cycle RED → GREEN sur au moins une tâche ?

---

> *Bloqué ou incertain sur comment intervenir ? → [hints.md](./hints.md)*
