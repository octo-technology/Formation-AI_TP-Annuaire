# Hints

Ce fichier est un filet de sécurité. Consultez-le si vous êtes bloqué — mais essayez d'abord par vous-même.

Les hints sont progressifs : niveau 1 déblocage léger, niveau 2 orientation concrète, niveau 3 pointeur direct vers la solution dans `annuaire_VF/`.

---

## Étape 1 — Brainstorming

<details>
<summary>💡 Niveau 1 — Question de réflexion</summary>

Avez-vous relu `ressources/instructions.txt` en entier, y compris les sections backend et frontend séparément ? Certains comportements importants sont décrits dans la section backend mais ont un impact sur le frontend.

</details>

<details>
<summary>💡 Niveau 2 — Orientation</summary>

Le fichier `instructions.txt` mentionne explicitement deux choses qui sont souvent oubliées dans la spec :
- La durée de cache (12 heures en session navigateur)
- Le fait que la récupération de photo est hors-scope pour cette itération

Votre spec doit explicitement inclure la contrainte de cache ET exclure la photo.

</details>

<details>
<summary>💡 Niveau 3 — Référence</summary>

Consultez `annuaire_VF/specs/002-person-search/spec.md` pour voir une spec complète issue de ce même `instructions.txt`. Comparez avec la vôtre pour identifier les manques.

</details>

---

## Étape 2 — Plan

<details>
<summary>💡 Niveau 1 — Question de réflexion</summary>

Votre plan couvre-t-il les deux côtés de l'application ? Un plan qui ne décrit que le frontend (ou que le backend) est incomplet.

</details>

<details>
<summary>💡 Niveau 2 — Orientation</summary>

Un plan complet pour ce TP doit inclure au minimum :
- Backend : un modèle TypeScript `Person`, un endpoint `GET /api/people`, un fichier JSON de données
- Frontend : une page de recherche, un composant de filtrage en temps réel, une fiche signalétique, la gestion du cache sessionStorage

Si l'un de ces éléments est absent de votre plan, demandez à l'agent de le compléter avant de commencer l'implémentation.

</details>

<details>
<summary>💡 Niveau 3 — Référence</summary>

Consultez `annuaire_VF/specs/002-person-search/plan.md` pour voir la structure d'un plan complet. Consultez également `annuaire_VF/specs/002-person-search/tasks.md` pour le découpage en tâches.

</details>

---

## Étape 3 — Implémentation

<details>
<summary>💡 Niveau 1 — Question de réflexion</summary>

Si les tests passent mais que l'application ne se comporte pas comme prévu dans le navigateur, quelle est la différence entre ce que le test vérifie et ce que vous testez manuellement ?

</details>

<details>
<summary>💡 Niveau 2 — Orientation</summary>

Les problèmes d'implémentation les plus fréquents dans ce TP :
- Le proxy Vite (`/api/*` → `localhost:3001`) n'est pas configuré → les appels API échouent côté navigateur
- Le cache sessionStorage n'est pas invalidé après 12 heures → tester avec `Date.now()` dans la console
- Le filtrage est sensible à la casse → vérifier que la comparaison utilise `.toLowerCase()` des deux côtés

</details>

<details>
<summary>💡 Niveau 3 — Référence</summary>

Consultez les fichiers sources dans `annuaire_VF/frontend/src/` et `annuaire_VF/backend/src/` pour voir une implémentation complète. Comparez avec votre code pour identifier l'écart, puis demandez à l'agent de corriger — ne copiez pas directement.

</details>

---

## Étape 4 — Vérification

<details>
<summary>💡 Niveau 1 — Question de réflexion</summary>

Le scénario qui ne fonctionne pas est-il couvert par un test existant ? Si oui, le test passe-t-il vraiment, ou avez-vous un faux positif ?

</details>

<details>
<summary>💡 Niveau 2 — Orientation</summary>

Pour vérifier le cache : ouvrir les DevTools (F12) → onglet Application → Session Storage. Vous devez voir une clé avec les données de l'annuaire et un timestamp. Si la clé n'existe pas, le cache n'est pas implémenté.

Pour vérifier le proxy Vite : ouvrir les DevTools → onglet Réseau → filtrer sur `api/people`. La requête doit retourner 200 avec un tableau JSON.

</details>

<details>
<summary>💡 Niveau 3 — Référence</summary>

Consultez `annuaire_VF/specs/003-e2e-main-flow/` pour voir les tests end-to-end qui couvrent le flow complet. Si votre application passe ces scénarios manuellement, vous avez réussi le TP.

</details>
