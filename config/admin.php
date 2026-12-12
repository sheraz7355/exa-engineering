<?php

/*
| Admin-panel account created by the database seeder.
|
| The password is never committed: set ADMIN_PASSWORD in .env before running
| `php artisan db:seed`. Without it, the seeder creates no admin account.
| The admin can sign in with either the name or the email.
*/

return [
    'name'     => env('ADMIN_NAME', 'admin'),
    'email'    => env('ADMIN_EMAIL', 'admin@exaengineering.com'),
    'password' => env('ADMIN_PASSWORD'),
];
