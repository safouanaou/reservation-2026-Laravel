<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
            Gate::define('create-artist', fn (User $user) => 
        $user->role === 'admin');
            Gate::define('update-artist', fn (User $user) =>
        $user->role ==='admin');
            Gate::define('delete-artist', fn (User $user) =>
        $user->role ==='admin');

    }
}
