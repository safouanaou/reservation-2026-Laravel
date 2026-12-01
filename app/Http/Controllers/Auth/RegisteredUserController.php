<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\User;
use Illuminate\Support\Facades\Auth;


class RegisteredUserController extends Controller
{
    
    //Affiche la page React du formulaire d'inscription (Auth/Register) via Inertia.
     
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    //Valide les données du formulaire, crée le nouvel utilisateur, le connecte et le redirige.
     
    public function store(Request $request)
    {
        // Valide les champs envoyés (email unique en base et mot de passe confirmé via password_confirmation)
        $validated = $request->validate([
            'firstname' => ['required', 'string', 'max:60'],
            'lastname' => ['required', 'string', 'max:60'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'confirmed'],
        ]);

        // Crée l'utilisateur en base de données (le mot de passe est haché automatiquement grâce au cast 'hashed' dans User.php)
        $user = User::create($validated);

        // Connecte automatiquement l'utilisateur et régénère l'ID de session pour prévenir les attaques par fixation de session
        Auth::login($user);
        $request->session()->regenerate();

        // Redirige l'utilisateur connecté vers la liste des artistes
        return redirect()->route('artist.index');
    }
}
