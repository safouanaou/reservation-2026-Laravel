# Projet Réservations

Dépôt individuel du cours de projet d’intégration à l’ICC Bruxelles. L’objectif est de développer une application web de réservation de spectacles : consulter le catalogue, choisir une représentation et réserver des places.

## État actuel

- Gestion des artistes : liste, fiche, ajout, modification et suppression.
- Inscription d’un utilisateur et ouverture de sa session après l’inscription.
- Modèles, migrations et données de démonstration pour la gestion des artistes.

## Suite du projet

- Compléter la connexion, la déconnexion, la réinitialisation du mot de passe et les droits d’accès par rôle.
- Modéliser les liens entre artistes, métiers, spectacles, lieux, représentations, tarifs et réservations.
- Développer le catalogue et le parcours de réservation.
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
