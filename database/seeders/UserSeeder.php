<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $now = now();

        DB::table('users')->upsert([
            [
                'login' => 'admin',
                'firstname' => 'Admin',
                'lastname' => 'User',
                'email' => 'admin@example.com',
                'langue' => 'fr',
                'role' => 'admin',
                'password' => Hash::make('Admin123!'),
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'login' => 'member',
                'firstname' => 'Member',
                'lastname' => 'User',
                'email' => 'member@example.com',
                'langue' => 'fr',
                'role' => 'member',
                'password' => Hash::make('Member123!'),
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ], ['email'], ['login', 'firstname', 'lastname', 'langue', 'role', 'password', 'updated_at']);
    }
}
