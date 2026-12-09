<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('login', 30)->unique()->after('id');
            $table->string('langue', 2)->default('fr')->after('email');
            $table->enum('role', ['admin', 'member', 'affiliate', 'press'])
                ->default('member')
                ->after('langue');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['login', 'langue', 'role']);
        });
    }
};
