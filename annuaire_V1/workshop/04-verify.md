# Étape 4 — Valider et conclure

**Skill :** `superpowers:verification-before-completion`

---

## Contexte

L'implémentation est terminée, les tests passent. Avant de conclure, vous allez vérifier manuellement que l'application correspond à ce que vous aviez défini dans la spec — pas juste à ce que les tests vérifient.

---

## Ce que vous devez faire

Demandez à l'agent de procéder à la vérification finale. Le skill `superpowers:verification-before-completion` doit se déclencher et vous guider pour confirmer que chaque critère de succès est rempli.

---

## Ce que vous obtenez en sortie

- La **confirmation explicite** que chaque critère de succès de votre spec est rempli
- Un rapport de vérification produit par l'agent
- La certitude que l'implémentation correspond à la spec — pas juste aux tests

---

## Scénarios manuels à tester

Reprenez les critères de succès de votre spec et testez-les dans le navigateur :

1. **Accès depuis la landing page** — Le bouton "Accéder à l'annuaire" navigue bien vers la page de recherche
2. **Recherche en temps réel** — Taper les premières lettres d'un nom affiche les résultats instantanément
3. **Recherche insensible à la casse** — "faure", "FAURE" et "Faure" donnent le même résultat
4. **Sélection d'une personne** — Cliquer sur un résultat affiche la fiche signalétique complète
5. **Aucun résultat** — Une recherche sans correspondance affiche un message approprié
6. **Cache 12 heures** — Recharger la page ne refait pas l'appel API (vérifier dans l'onglet Réseau des DevTools)

---

## Si quelque chose ne fonctionne pas

Comparez votre implémentation avec `annuaire_VF/` pour identifier l'écart. Ne copiez pas — comprenez la différence et demandez à l'agent de corriger.

---

## Questions de validation

- Tous les scénarios manuels de la liste ci-dessus passent-ils ?
- L'agent a-t-il confirmé que chaque critère de succès de la spec est rempli ?
- Y a-t-il un écart entre ce que les tests vérifient et ce que vous avez testé manuellement ?

---

## Débrief

Prenez quelques minutes pour réfléchir à ces questions :

- Qu'est-ce que la spec a clarifié que vous n'aviez pas anticipé en lisant juste `instructions.txt` ?
- À quel moment avez-vous dû intervenir sur l'agent ? Pourquoi ?
- Qu'est-ce qui aurait été différent en mode vibe coding ?
- Quelle étape vous a semblé la plus utile ? La plus difficile ?

---

> *Bloqué sur un scénario qui ne fonctionne pas ? → [hints.md](./hints.md)*
