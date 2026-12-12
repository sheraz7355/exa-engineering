# Deploying EXA Engineering

Laravel 13 + Inertia (React) + SQLite — same stack and server layout as the
sister Laravel site already running on the Hostinger VPS.

## Server layout (planned)

- Host: Hostinger VPS `72.60.234.218` (Ubuntu 22.04), app user `deploy`
- Path: `/var/www/exa-engineering`
- Web: nginx + php8.4-fpm, `root /var/www/exa-engineering/public`
- Queue worker: systemd unit `exa-queue` (`php artisan queue:work --tries=3`)
- Scheduler: `* * * * * cd /var/www/exa-engineering && php artisan schedule:run >> /dev/null 2>&1` in `deploy`'s crontab
- Domain: `exaengineering.org` + `www.exaengineering.org` → VPS, SSL via certbot

## First-time setup

```bash
sudo mkdir -p /var/www/exa-engineering && sudo chown deploy:www-data /var/www/exa-engineering
cd /var/www/exa-engineering && git clone https://github.com/sheraz7355/exa-engineering.git .
cp .env.example .env            # set APP_URL=https://exaengineering.org, APP_ENV=production, APP_DEBUG=false
composer install --no-dev --optimize-autoloader
php artisan key:generate
touch database/database.sqlite
php artisan migrate --force && php artisan db:seed --force
php artisan storage:link
php artisan webpush:vapid       # append the printed VAPID keys to .env
npm ci && npm run build
php artisan config:cache && php artisan route:cache && php artisan view:cache
sudo chown -R deploy:www-data storage bootstrap/cache database
sudo chmod -R 775 storage bootstrap/cache database
```

nginx server block: copy the sister site's block, change `server_name` to
`exaengineering.org www.exaengineering.org` and `root` to
`/var/www/exa-engineering/public`, then `sudo certbot --nginx -d exaengineering.org -d www.exaengineering.org`.

## Admin

- Admin panel: `/admin/login` (any `users` row is an admin). Create one with
  `php artisan tinker` → `User::create([...])`. The seeder creates
  `test@example.com` / `password` — change or delete it in production.
- Client portal: `/portal/login` (credentials are issued from the admin CRM).

## Certificates

Certificate signatory details live in `config/certificate.php` (overridable via
`CERT_*` env vars). Set `CERT_PEC_LICENSE` to EXA's company PEC licence and
place EXA's company stamp at `public/certificate/stamp.png`.

## CI deploys

`.github/workflows/deploy.yml` is manual-only (`workflow_dispatch`) until the
server above exists. Once it does, add the `HOSTINGER_SSH_KEY` secret and switch
the trigger back to `push: branches: [main]` if you want auto-deploys.
