<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Schema::disableForeignKeyConstraints();
        User::truncate();
        Schema::enableForeignKeyConstraints();

        $now = now();

        $users = [
            [
                'login' => 'bob',
                'firstname' => 'Bob',
                'lastname' => 'Sull',
                'email' => 'bob@sull.com',
                'password' => '12345678',
                'langue' => 'fr',
                'role' => 'admin',
            ],
            [
                'login' => 'anna',
                'firstname' => 'Anna',
                'lastname' => 'Lyse',
                'email' => 'anna.lyse@sull.com',
                'password' => '12345678',
                'langue' => 'en',
                'role' => 'member',
            ],
            [
                'login' => 'fred',
                'firstname' => 'Fred',
                'lastname' => 'Sull',
                'email' => 'fred@sull.com',
                'password' => '12345678',
                'langue' => 'fr',
                'role' => 'admin',
            ],
        ];

        foreach ($users as &$user) {
            $user['email_verified_at'] = $now;
            $user['created_at'] = $now;
            $user['updated_at'] = null;
            $user['password'] = Hash::make($user['password']);
            $user['remember_token'] = Str::random(10);
        }
        unset($user);

        DB::table('users')->insert($users);

        User::factory(20)->create();
    }
}
