# EventHub

Mini-projet Angular 21.

## Description

EventHub est une petite application pour une association étudiante qui veut présenter ses activités : ateliers, conférences, sport, etc. On peut voir la liste des événements, ouvrir la page d'un événement, filtrer par catégorie et mettre des événements en favoris.

Tout se passe côté client. Les événements sont écrits directement dans le code TypeScript, donc pas d'API, pas de base de données et pas de connexion.

## Versions utilisées

- Node.js 22.23.4
- npm 11.21.2
- Angular CLI 21.2.29
- Angular 21

## Lancer le projet

```bash
git clone https://github.com/Eya-Baccouche/eventhub-angular21-baccouche-eya.git
cd eventhub-angular21-baccouche-eya
npm install
ng serve
```

Ensuite, ouvrir http://localhost:4200 dans le navigateur.

## Les composants

- **App** : le composant principal. Il contient le Header et le `<router-outlet>` qui affiche la page courante.
- **Header** : le titre de l'application et le menu pour naviguer.
- **EventList** : garde la liste des événements, les favoris et la catégorie choisie. Il affiche une carte par événement.
- **EventCard** : la carte d'un événement. Quand on clique sur le bouton favori, elle prévient EventList.
- **EventDetails** : la page d'un événement. Elle lit l'id dans l'URL et affiche l'événement correspondant.
- **NotFound** : la page qui s'affiche quand l'adresse n'existe pas.
- **About** : la page de présentation, chargée seulement quand on la visite (lazy loading).

## Ce qui est fait

- La liste de 6 événements, avec `@for` et un message avec `@empty` si elle est vide
- Les cartes (`input()`, `[src]`, pipes `date`, `currency` et `uppercase`)
- Les favoris avec `output()`, un signal et un compteur calculé avec `computed`
- Le filtre par catégorie, gardé dans un signal
- Les routes `/events`, `/events/:id`, `/about` et `**`, plus la redirection depuis l'adresse vide
- Le menu avec `routerLink` et `routerLinkActive`
- Un message quand l'identifiant d'un événement n'existe pas
- Le lazy loading de la page About avec `loadComponent()`
- Un affichage qui s'adapte à l'ordinateur et au téléphone

## Fonctionnalités realisées

J'ai testé à la main l'ouverture de l'application, le filtre, la liste vide, les favoris, le détail d'un événement, un identifiant inexistant, le lien actif du menu, une adresse inconnue et le chargement différé de `/about`.

## Captures d'écran

La liste des événements, avec le filtre et le compteur de favoris :

![Liste des événements](Screenshots/liste.png)

La page de détail d'un événement (route `/events/:id`) :

![Détail d'un événement](Screenshots/detail.png)

L'affichage sur téléphone, où les cartes passent sur une seule colonne :

![Version mobile](Screenshots/mobile.png)

Le chargement différé de la page About : au clic sur « À propos », seul le fichier `chunk-AXRSQ6CM.js` est demandé (initiateur `app.routes.ts`).

![Lazy loading dans l'onglet Network](Screenshots/lazy-loading.png)
