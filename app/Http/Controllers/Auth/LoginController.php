<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'status' => session('status'),
        ]);
    }

    // Valide les identifiants, connecte l'utilisateur et régénère la session.
    public function store(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            // Régénère l'ID de session pour prévenir les attaques par fixation de session
            $request->session()->regenerate();

            return redirect()->intended(route('artist.index'));
        }

        // En cas d'échec, renvoie vers le formulaire avec un message d'erreur générique sur l'email sans conserver le mot de passe
        return back()->withErrors([
            'email' => __('auth.failed'),
        ])->onlyInput('email');
    }

    // Déconnecte l'utilisateur, invalide la session et régénère le jeton CSRF.
    public function destroy(Request $request): RedirectResponse
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('artist.index');
    }
}
