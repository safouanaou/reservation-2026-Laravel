# Projet Réservations

Dépôt individuel du cours de projet d’intégration à l’ICC Bruxelles. L’objectif est de développer une application web de réservation de spectacles : consulter le catalogue, choisir une représentation et réserver des places.

## État actuel

- Gestion des artistes : liste, recherche, fiche, ajout, modification et suppression.
- Authentification complète : inscription, connexion (avec *Se souvenir de moi*), déconnexion et réinitialisation du mot de passe.
- Droits d’accès par rôle : lecture publique des artistes et actions d’écriture (ajout, modification, suppression) réservées aux administrateurs via des *Gates*.
- Modèles, migrations, factories et données de démonstration pour les artistes et les utilisateurs.

## Suite du projet

- Modéliser les entités et relations restantes : métiers, tarifs, localités, lieux, spectacles, représentations, réservations, avis et rôles multiples.
- Développer le catalogue des spectacles et le parcours de réservation.
- Mettre en place une API REST authentifiée.

## Technologies

Laravel 13 et PHP 8.3 ou supérieur, React avec Inertia.js, et Vite.

## Lancer le projet en local

Avec PHP, Composer, Node.js et npm installés, cloner le dépôt puis ouvrir un terminal dans le dossier du projet. Configurer la base de données dans `.env` si nécessaire, puis lancer :

```bash
composer setup
php artisan db:seed
php artisan serve
```

Ouvrir ensuite `http://localhost:8000/artist`. Après une modification du frontend, lancer `npm run dev` dans un second terminal.
