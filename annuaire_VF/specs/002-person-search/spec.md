# Feature Specification: Annuaire - Recherche de Personnes

**Feature Branch**: `002-person-search`  
**Created**: March 19, 2026  
**Status**: Draft  
**Input**: User description: "cette api consiste à la recherche de personnes"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Recherche Rapide par Nom/Prénom (Priority: P1)

Un employé cherche rapidement un collègue par son nom ou prénom pour obtenir ses informations de contact. Il tape les premières lettres du nom, et la liste des personnes correspondantes apparaît instantanément.

**Why this priority**: C'est le cas d'usage le plus fréquent dans un annuaire d'entreprise - trouver quelqu'un dont on connaît le nom pour le contacter.

**Independent Test**: Peut être testé en saisissant un nom partiel et en vérifiant que les résultats s'affichent en temps réel avec les informations de base de chaque personne.

**Acceptance Scenarios**:

1. **Given** l'utilisateur est sur la page de recherche, **When** il saisit "Dup" dans le champ de recherche, **Then** toutes les personnes dont le nom ou prénom contient "Dup" sont affichées instantanément
2. **Given** l'utilisateur voit une liste de résultats, **When** il continue à taper pour affiner sa recherche, **Then** la liste se met à jour automatiquement sans rechargement de page
3. **Given** l'utilisateur a saisi un nom complet, **When** une seule personne correspond, **Then** cette personne unique est affichée dans les résultats

---

### User Story 2 - Consultation de Fiche Signalétique (Priority: P1)

Un employé sélectionne une personne dans les résultats de recherche pour consulter ses informations complètes : organisation, manager, date d'arrivée.

**Why this priority**: Une fois la personne trouvée, l'utilisateur doit pouvoir accéder à ses informations détaillées pour comprendre son rôle et son contexte dans l'organisation.

**Independent Test**: Peut être testé en sélectionnant une personne dans les résultats et en vérifiant que toutes les informations (nom, prénom, quadrigramme, organisation, manager, date d'entrée) sont affichées de manière claire.

**Acceptance Scenarios**:

1. **Given** l'utilisateur voit des résultats de recherche, **When** il clique sur une personne, **Then** sa fiche signalétique complète s'affiche avec nom, prénom, quadrigramme, organisation, manager et date d'entrée
2. **Given** l'utilisateur consulte une fiche, **When** le manager est mentionné, **Then** le nom du manager est clairement identifiable
3. **Given** l'utilisateur consulte une fiche, **When** toutes les informations sont affichées, **Then** elles sont formatées de manière lisible et professionnelle

---

### User Story 3 - Recherche par Quadrigramme (Priority: P2)

Un employé connaît le quadrigramme d'un collègue et souhaite retrouver rapidement son identité complète et ses informations.

**Why this priority**: Le quadrigramme est un identifiant unique souvent utilisé dans les communications internes (emails, tickets, etc.). Cette recherche est moins fréquente que par nom mais très utile pour identifier quelqu'un à partir de son code.

**Independent Test**: Peut être testé en saisissant un quadrigramme connu et en vérifiant que la personne correspondante est trouvée et affichée.

**Acceptance Scenarios**:

1. **Given** l'utilisateur connaît un quadrigramme "ABCD", **When** il le saisit dans le champ de recherche, **Then** la personne correspondante est affichée
2. **Given** l'utilisateur saisit un quadrigramme partiel, **When** plusieurs personnes ont des quadrigrammes similaires, **Then** toutes les correspondances sont affichées
3. **Given** l'utilisateur saisit un quadrigramme inexistant, **When** aucune personne ne correspond, **Then** un message approprié indique qu'aucun résultat n'a été trouvé

---

### User Story 4 - Accès depuis la Page d'Accueil (Priority: P2)

Un utilisateur visite la page d'accueil de l'application et accède facilement à la fonction de recherche de personnes via un bouton ou lien visible.

**Why this priority**: L'accès à la recherche doit être intuitif et immédiat depuis la page d'accueil pour une expérience utilisateur fluide.

**Independent Test**: Peut être testé en ouvrant la page d'accueil et en cliquant sur le bouton de recherche pour accéder à l'annuaire.

**Acceptance Scenarios**:

1. **Given** l'utilisateur est sur la page d'accueil, **When** il clique sur le bouton de recherche, **Then** il est redirigé vers la page de recherche de personnes
2. **Given** le système vient de démarrer, **When** l'utilisateur clique sur le bouton de recherche, **Then** la page se charge et est prête à accepter une recherche
3. **Given** l'utilisateur a déjà effectué une recherche, **When** il retourne à la page d'accueil puis revient à la recherche, **Then** ses résultats précédents sont encore disponibles

---

### User Story 5 - Performance et Disponibilité des Données (Priority: P3)

Un utilisateur effectue plusieurs recherches au cours de sa journée de travail sans que l'application n'ait besoin de recharger les données à chaque fois.

**Why this priority**: Optimise l'expérience utilisateur en réduisant les temps de chargement et en permettant une utilisation fluide même avec des connexions réseau variables.

**Independent Test**: Peut être testé en effectuant plusieurs recherches successives et en vérifiant que les temps de réponse restent constants.

**Acceptance Scenarios**:

1. **Given** l'utilisateur a chargé la page de recherche une première fois, **When** il effectue plusieurs recherches dans les heures qui suivent, **Then** les résultats apparaissent instantanément sans rechargement visible
2. **Given** l'utilisateur ferme et rouvre l'application dans la même session, **When** il effectue une nouvelle recherche dans les 12 heures, **Then** les données sont toujours disponibles sans rechargement
3. **Given** plus de 12 heures se sont écoulées depuis la première visite, **When** l'utilisateur revient à l'application, **Then** les données sont rafraîchies automatiquement

---

### Edge Cases

- Que se passe-t-il quand l'utilisateur saisit des caractères spéciaux ou accentués dans la recherche ?
- Comment le système gère-t-il une recherche avec un critère qui retourne des centaines de résultats ?
- Que se passe-t-il si aucune personne ne correspond aux critères de recherche ?
- Comment le système réagit-il si les données de l'annuaire ne sont pas accessibles ?
- Que se passe-t-il si le manager d'une personne n'existe plus dans l'annuaire ?
- Comment sont affichées les personnes sans manager (dirigeants) ?
- Que se passe-t-il si la recherche est effectuée avec uniquement des espaces ou caractères vides ?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: L'utilisateur DOIT pouvoir accéder à la page de recherche depuis la page d'accueil via un bouton ou lien clairement visible
- **FR-002**: L'utilisateur DOIT pouvoir rechercher des personnes en saisissant du texte dans un champ de recherche unique
- **FR-003**: Le système DOIT rechercher simultanément dans le nom, prénom et quadrigramme de chaque personne
- **FR-004**: Les résultats DOIVENT s'afficher en temps réel au fur et à mesure de la saisie, sans nécessiter de validation (recherche instantanée)
- **FR-005**: Chaque résultat de recherche DOIT afficher au minimum le nom et prénom de la personne
- **FR-006**: L'utilisateur DOIT pouvoir sélectionner une personne dans les résultats pour voir sa fiche signalétique complète
- **FR-007**: La fiche signalétique DOIT afficher : nom, prénom, quadrigramme, organisation, manager, et date d'entrée dans la société
- **FR-008**: Le système DOIT indiquer clairement quand aucun résultat ne correspond à la recherche
- **FR-009**: La recherche DOIT être insensible à la casse (majuscules/minuscules)
- **FR-010**: Les données de l'annuaire DOIVENT être chargées une seule fois au démarrage de l'application et conservées pendant 12 heures maximum
- **FR-011**: Après 12 heures, les données DOIVENT être automatiquement rafraîchies lors de la prochaine utilisation
- **FR-012**: Le système DOIT récupérer toutes les personnes de l'annuaire au chargement initial
- **FR-013**: L'affichage de la photo de profil N'EST PAS implémenté dans cette itération
- **FR-014**: Le système DOIT gérer les personnes qui ont un manager et celles qui n'en ont pas (dirigeants)

### Key Entities

- **Personne**: Représente un employé de l'organisation avec les attributs suivants :
  - Identifiant unique (uid)
  - Quadrigramme (identifiant court de 4 lettres)
  - Nom et prénom
  - Date d'entrée dans la société
  - Organisation de rattachement
  - Manager (référence à une autre Personne, optionnel pour les dirigeants)
  - Nom de fichier photo (non utilisé dans cette itération)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: L'utilisateur peut trouver une personne par son nom en moins de 5 secondes
- **SC-002**: Les résultats de recherche apparaissent en moins de 300ms après chaque frappe clavier
- **SC-003**: 100% des recherches par nom, prénom ou quadrigramme exact retournent la personne correspondante
- **SC-004**: L'utilisateur peut consulter la fiche complète d'une personne en un seul clic depuis les résultats
- **SC-005**: Toutes les informations de la fiche signalétique (6 attributs) sont affichées de manière lisible
- **SC-006**: Après le premier chargement, les recherches ultérieures dans les 12 heures s'exécutent sans délai réseau
- **SC-007**: La page de recherche est accessible depuis la page d'accueil en un seul clic
- **SC-008**: 95% des utilisateurs trouvent la personne qu'ils cherchent dès leur première recherche
