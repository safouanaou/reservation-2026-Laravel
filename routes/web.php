<?php

use App\Http\Controllers\ArtistController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\PasswordResetController;
use Illuminate\Support\Facades\Route;

// Redirections par defaut vers la page principale des artistes
Route::redirect('/', '/artist');
Route::redirect('/react', '/artist');

// Routes publiques de lecture des artistes
Route::get('/artist', [ArtistController::class, 'index'])
    ->name('artist.index');

Route::get('/artist/{id}', [ArtistController::class, 'show'])
    ->name('artist.show');


// Routes d'authentification accessibles uniquement aux visiteurs non connectés
Route::middleware('guest')->group(function () {
    // Affiche le formulaire d'inscription
    Route::get('/register', [RegisteredUserController::class, 'create'])
        ->name('register');
    // Traite la soumission du formulaire et crée le compte utilisateur
    Route::post('/register', [RegisteredUserController::class, 'store']);

    // Affiche le formulaire de connexion
    Route::get('/login', [LoginController::class, 'create'])
        ->name('login');
    // Traite la soumission du formulaire de connexion
    Route::post('/login', [LoginController::class, 'store']);

    // Demande de lien de réinitialisation du mot de passe
    Route::get('/forgot-password', [PasswordResetController::class, 'create'])
        ->name('password.request');
    Route::post('/forgot-password', [PasswordResetController::class, 'sendResetLink'])
        ->name('password.email');

    // Formulaire et enregistrement du nouveau mot de passe
    Route::get('/reset-password/{token}', [PasswordResetController::class, 'showResetForm'])
        ->name('password.reset');
    Route::post('/reset-password', [PasswordResetController::class, 'resetPassword'])
        ->name('password.store');
});

// Routes accessibles uniquement aux utilisateurs connectés
Route::middleware('auth')->group(function () {
    // Déconnecte l'utilisateur
    Route::post('/logout', [LoginController::class, 'destroy'])
        ->name('logout');

    // Routes d'écriture pour la gestion des artistes (création, modification, suppression)
    Route::post('/artist', [ArtistController::class, 'store'])
        ->name('artist.store');

    Route::put('/artist/{id}', [ArtistController::class, 'update'])
        ->name('artist.update');

    Route::delete('/artist/{id}', [ArtistController::class, 'destroy'])
        ->name('artist.destroy');
});


