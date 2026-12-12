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
        // Admin account comes from config/admin.php (ADMIN_* in .env), so no
        // password is ever committed. Without ADMIN_PASSWORD, none is created.
        if ($password = config('admin.password')) {
            User::updateOrCreate(
                ['email' => config('admin.email')],
                ['name' => config('admin.name'), 'password' => $password],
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
