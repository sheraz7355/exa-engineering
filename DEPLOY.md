# Deploying EXA Engineering

Laravel 13 + Inertia (React) + SQLite, running on the Hostinger VPS next to the
other Laravel site on that server.

## Server layout (as deployed 2026-12-12)

- Host: Hostinger VPS `72.60.234.218` (Ubuntu 22.04), app user `deploy`
- Path: `/var/www/exa-engineering`, a git checkout of branch `exa-laravel`
- Web: nginx site `/etc/nginx/sites-available/exa-engineering` (`server_name
  exaengineering.org www.exaengineering.org`), php8.4-fpm (pool runs as `deploy`)
- Queue worker: systemd unit `exa-queue` (`php artisan queue:work`)
- Scheduler: `schedule:run` every minute in `deploy`'s crontab
- Database: SQLite at `database/database.sqlite` (not in git — back it up)

## Domain and SSL

Point `exaengineering.org` and `www.exaengineering.org` (A records) at
`72.60.234.218`. Once DNS has updated, run this once on the server as root:

```bash
exa-enable-ssl
```

It checks DNS, issues the Let's Encrypt certificate, turns on the HTTPS
redirect, and switches `APP_URL` to `https://exaengineering.org`. Until then
the site answers over plain HTTP only.

## Preview address (client review)

Until the domain is pointed, the site is reachable at
<https://srv2242383.hstgr.cloud> (the server's own hostname, with its own
certificate). It sends `X-Robots-Tag: noindex` so search engines skip it. The
nginx site is `/etc/nginx/sites-available/exa-preview`; remove it and its
symlink in `sites-enabled` once exaengineering.org is live.

## Updating the site

On the server, as `deploy`:

```bash
cd /var/www/exa-engineering
git pull origin exa-laravel
composer install --no-dev --optimize-autoloader --no-interaction
npm ci && npm run build
php artisan migrate --force
php artisan config:cache && php artisan route:cache && php artisan view:cache
sudo systemctl restart php8.4-fpm
php artisan queue:restart
```

`.github/workflows/deploy.yml` runs the same steps from GitHub Actions
(manual trigger). It needs a `HOSTINGER_SSH_KEY` repository secret holding the
`deploy` user's SSH key; without it the workflow cannot connect.

## Admin

- Admin panel: `/admin/login`. Sign in with the admin's name or email.
- The admin account is created by the seeder from `ADMIN_NAME`, `ADMIN_EMAIL`
  and `ADMIN_PASSWORD` in `.env` (see `config/admin.php`) on first setup. To
  change the password later, run `php artisan tinker` and then
  `App\Models\User::where('name', 'admin')->first()->update(['password' => 'new-password']);`
- **Website Pages** edits the page text, photos, video, logos, contact details and
  the solar calculator's rates and prices, laid out page by page with a search
  box. The built-in text is in `resources/content/site.json`; only what the admin
  changed is stored, in the `settings` table as `content.<section>`. The form is
  described in `resources/js/data/contentSchema.js`.
- **Store Settings** holds the store's default images, WhatsApp numbers and
  announcements.
- Website inquiries (contact forms) appear under **Inquiries** in the admin.
- Client portal: `/portal/login` (credentials are issued from the admin CRM).

## Still to supply

- Certificates: set `CERT_PEC_LICENSE` to EXA's company PEC licence and place
  the company stamp at `public/certificate/stamp.png` (`config/certificate.php`).
- Analytics: set `GA_MEASUREMENT_ID` to EXA's own GA4 property.
- Mail: `MAIL_MAILER` is `log`; configure SMTP if inquiry emails are wanted.
