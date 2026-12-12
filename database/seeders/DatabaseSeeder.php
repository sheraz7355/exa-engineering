<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin account comes from the environment so no password is ever
        // committed: set ADMIN_PASSWORD (and optionally ADMIN_NAME / ADMIN_EMAIL)
        // in .env before seeding. Without it, no admin is created.
        if ($password = env('ADMIN_PASSWORD')) {
            User::updateOrCreate(
                ['email' => env('ADMIN_EMAIL', 'admin@exaengineering.com')],
                ['name' => env('ADMIN_NAME', 'admin'), 'password' => $password],
            );
        }

        $this->call([
            ProjectSeeder::class,
            CatalogSeeder::class,
            ProductSeeder::class,
            PriceHistorySeeder::class,
            SettingsSeeder::class,
        ]);
    }
}
