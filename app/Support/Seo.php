<?php

namespace App\Support;

use App\Models\Project;
use Illuminate\Support\Str;

/**
 * Central, server-side source of truth for all SEO metadata and structured
 * data (JSON-LD). This is what search engines and social scrapers actually
 * read on the first byte of every page, because the public site is an
 * Inertia SPA and crawlers should never have to execute JavaScript to see
 * the title, description, canonical URL, Open Graph tags or schema.
 *
 * The same array is:
 *   - shared to the Blade root template (rendered into <head> server-side), and
 *   - shared to Inertia as the `seo` prop (so client-side navigation can keep
 *     the tags in sync without producing duplicates).
 *
 * @see \App\Http\Middleware\HandleInertiaRequests::share()
 * @see resources/views/app.blade.php
 * @see resources/js/components/SEO.jsx
 */
class Seo
{
    public const SITE_NAME   = 'EXA Engineering';
    public const LEGAL_NAME  = 'Exa Engineering (Private) Limited';
    public const SITE_URL    = 'https://exaengineering.org';
    public const DEFAULT_IMG = '/og-image.jpg';
    public const LOGO        = '/brand-logos/android-chrome-512x512.png';
    public const PHONE       = '+92-314-1444880';
    public const PHONE_ALT   = '+92-314-1444880';
    public const EMAIL       = 'info@exaengineering.com';
    public const STREET      = '94-C J1, Johar Town Phase 2';
    public const CITY        = 'Lahore';
    public const REGION      = 'Punjab';
    public const POSTAL      = '54000';
    public const COUNTRY     = 'PK';
    public const GEO_LAT     = '31.4697';
    public const GEO_LNG     = '74.2728';
    public const LOCALE      = 'en_PK';
    public const THEME_COLOR = '#0A1A2F';

    /**
     * A broad, coherent keyword universe covering every service, system type,
     * sector, city and brand EXA Engineering works with. Used for the <meta keywords>
     * tag and to seed page-level keyword lists. Kept human-readable so it never
     * reads as spam.
     */
    public const GLOBAL_KEYWORDS = 'engineering firm Pakistan, engineering company Lahore, structural engineering, civil construction, road and bridge construction, underpass construction, building construction, EPC contractor Pakistan, engineering consulting, feasibility study, energy audit, Exa Engineering, EXA Engineering, solar engineering, utility-scale solar, industrial solar installation, solar company in Pakistan, solar panel installation, solar system installation, solar company Lahore, solar panels price in Pakistan, solar system price in Pakistan, residential solar, home solar system, commercial solar, industrial solar, agricultural solar, off grid solar system, on grid solar system, hybrid solar system, net metering Pakistan, solar net metering, solar financing, solar on installments, solar EMI, bank financed solar, power purchase agreement, PPA solar, rooftop solar, ground mounted solar, solar EPC, solar inverter, solar battery, lithium battery storage, solar panel, mono PERC solar panel, bifacial solar panel, K-Electric net metering, LESCO net metering, solar for factories, solar for mills, solar for homes, renewable energy Pakistan, clean energy, green energy Pakistan, MWp solar plant, KWp solar system, Trina Solar, JinkoSolar, LONGi, Canadian Solar, Huawei solar, GoodWe, Fronius, SMA, Voltronic, solar installation near me';

    /**
     * Human-readable service areas (drives areaServed schema + copy relevance).
     *
     * @var list<string>
     */
    public const SERVICE_AREAS = [
        'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad',
        'Multan', 'Gujranwala', 'Sialkot', 'Sheikhupura', 'Kasur',
        'Okara', 'Sahiwal', 'Hattar', 'Punjab', 'Pakistan',
    ];

    /**
     * Blog posts live in the front-end data layer, but their canonical
     * metadata is mirrored here so crawlers get real per-article titles and
     * descriptions server-side (no JS execution required).
     *
     * @var array<string, array{title: string, description: string, date: string}>
     */
    public const BLOG = [
        'bashir-sons-5mwp-two-lender-financing' => [
            'title'       => "Inside Bashir Sons' 5 MWp Plant: How Two Lenders Powered One Project",
            'description' => 'One rooftop plant, two financing partners. Askari Bank funded 4 MWp and Parwaz Financial backed 1 MWp. See how EXA Engineering engineered, wired and energised all 5 MWp on Huawei inverters.',
            'date'        => '2026-07-01',
        ],
        'solar-financing-options-pakistan' => [
            'title'       => 'Self-Finance, Installments, Bank Loan or PPA: Which Solar Plan Fits You?',
            'description' => 'Four clear ways to fund your switch to solar in Pakistan — outright ownership, easy monthly installments, a bank-financed EMI, or a zero-investment Power Purchase Agreement. Compare the trade-offs.',
            'date'        => '2026-06-24',
        ],
        'off-grid-hybrid-on-grid-solar-systems' => [
            'title'       => 'Off-Grid vs Hybrid vs On-Grid: Which Solar System Is Right for You?',
            'description' => 'On-grid cuts bills through net metering, off-grid frees you from the grid with battery storage, and hybrid delivers both plus outage protection. Match the right solar system to your home, business or farm.',
            'date'        => '2026-06-16',
        ],
    ];

    /**
     * Build the complete SEO payload for a request path (as returned by
     * Illuminate\Http\Request::path(), i.e. '/' for the homepage, 'about',
     * 'projects/some-slug', etc.).
     *
     * @return array<string, mixed>
     */
    public static function forPath(string $path): array
    {
        $path = trim($path, '/');

        // Non-public areas must never be indexed.
        if ($path === '' ? false : Str::is(['admin*', 'portal*', 'api/*', 'media*', 'verify/*'], $path)) {
            return static::finalize([
                'title'       => static::title('EXA Engineering'),
                'description' => 'Exa Engineering (Private) Limited — structural, civil-construction and solar engineering in Pakistan.',
                'robots'      => 'noindex, nofollow',
                'path'        => $path,
                'schemas'     => [],
            ]);
        }

        return match (true) {
            $path === ''                        => static::home(),
            $path === 'about'                   => static::about(),
            $path === 'solutions'               => static::solutions(),
            $path === 'solar'                   => static::solar(),
            $path === 'projects'                => static::projects(),
            $path === 'contact'                 => static::contact(),
            $path === 'store'                   => static::store(),
            Str::startsWith($path, 'projects/') => static::projectDetail(Str::after($path, 'projects/')),
            Str::startsWith($path, 'blog/')     => static::blogDetail(Str::after($path, 'blog/')),
            default                             => static::home(),
        };
    }

    // ---------------------------------------------------------------------
    // Per-page definitions
    // ---------------------------------------------------------------------

    private static function home(): array
    {
        return static::finalize([
            'title'       => 'EXA Engineering | Structural, Civil & Solar Engineering in Pakistan',
            'description' => 'Exa Engineering (Private) Limited delivers structural, civil-construction and utility-scale solar engineering across Pakistan — roads, bridges, underpasses, buildings and megawatt solar arrays. 700+ projects and 150+ MW of solar delivered.',
            'keywords'    => static::GLOBAL_KEYWORDS,
            'path'        => '',
            'breadcrumbs' => [['Home', static::SITE_URL]],
            'schemas'     => [
                static::organizationSchema(),
                static::websiteSchema(),
                static::localBusinessSchema(),
            ],
        ]);
    }

    private static function about(): array
    {
        return static::finalize([
            'title'       => 'About EXA Engineering | Structural, Civil & Solar Engineering Firm',
            'description' => 'Learn about Exa Engineering (Private) Limited — certified engineers behind 700+ projects and 150+ MW of solar across Pakistan, with data-driven design, independent peer review and on-site construction oversight.',
            'path'        => 'about',
            'breadcrumbs' => [['Home', static::SITE_URL], ['About', static::SITE_URL.'/about']],
            'schemas'     => [static::organizationSchema(), static::breadcrumbSchema([
                ['Home', static::SITE_URL], ['About', static::SITE_URL.'/about'],
            ])],
        ]);
    }

    private static function solutions(): array
    {
        return static::finalize([
            'title'       => 'Engineering Solutions – Structural, Civil, Solar & Consulting | EXA Engineering',
            'description' => 'Explore EXA Engineering’s practices in Pakistan: structural engineering, civil construction (roads, bridges, underpasses, buildings), solar and renewable energy, and engineering consulting — surveyed, modelled, peer-reviewed and overseen on site.',
            'path'        => 'solutions',
            'breadcrumbs' => [['Home', static::SITE_URL], ['Solutions', static::SITE_URL.'/solutions']],
            'schemas'     => array_merge(
                static::serviceSchemas(),
                [static::faqSchema(), static::breadcrumbSchema([
                    ['Home', static::SITE_URL], ['Solutions', static::SITE_URL.'/solutions'],
                ])],
            ),
        ]);
    }

    private static function solar(): array
    {
        return static::finalize([
            'title'       => 'Solar Engineering – Industrial, Commercial & Utility-Scale PV | EXA Engineering',
            'description' => 'EXA Engineering’s solar practice: industrial and utility-scale PV arrays, commercial rooftops, net metering and storage across Pakistan. 150+ MW delivered, with structural racking design, yield modelling, flexible financing and 24/7 monitoring.',
            'path'        => 'solar',
            'breadcrumbs' => [['Home', static::SITE_URL], ['Solar', static::SITE_URL.'/solar']],
            'schemas'     => [static::faqSchema(), static::breadcrumbSchema([
                ['Home', static::SITE_URL], ['Solar', static::SITE_URL.'/solar'],
            ])],
        ]);
    }

    private static function projects(): array
    {
        return static::finalize([
            'title'       => 'Our Projects in Pakistan | EXA Engineering',
            'description' => 'Browse EXA Engineering’s portfolio of delivered projects across Pakistan — industrial structures, rooftop and ground-mounted solar plants from KWp to multi-MWp for steel mills, flour mills, pharma, food industry and more. 700+ projects delivered.',
            'path'        => 'projects',
            'breadcrumbs' => [['Home', static::SITE_URL], ['Projects', static::SITE_URL.'/projects']],
            'schemas'     => [static::projectsItemListSchema(), static::breadcrumbSchema([
                ['Home', static::SITE_URL], ['Projects', static::SITE_URL.'/projects'],
            ])],
        ]);
    }

    private static function contact(): array
    {
        return static::finalize([
            'title'       => 'Contact EXA Engineering | Request a Consultation in Lahore, Pakistan',
            'description' => 'Contact EXA Engineering for a consultation on your structural, civil or solar project. Call +92 314 1444880, email info@exaengineering.com or visit 94-C J1, Johar Town, Lahore.',
            'path'        => 'contact',
            'breadcrumbs' => [['Home', static::SITE_URL], ['Contact', static::SITE_URL.'/contact']],
            'schemas'     => [static::localBusinessSchema(), static::breadcrumbSchema([
                ['Home', static::SITE_URL], ['Contact', static::SITE_URL.'/contact'],
            ])],
        ]);
    }

    private static function store(): array
    {
        return static::finalize([
            'title'       => 'Solar Store – Buy Solar Panels, Inverters & Batteries in Pakistan | EXA Engineering',
            'description' => 'Shop genuine solar products at EXA Engineering: solar panels, inverters, lithium batteries and complete solar systems from Trina, JinkoSolar, LONGi, Canadian Solar, Huawei and GoodWe. Best solar prices in Pakistan with warranty.',
            'path'        => 'store',
            'breadcrumbs' => [['Home', static::SITE_URL], ['Store', static::SITE_URL.'/store']],
            'schemas'     => [static::storeSchema(), static::breadcrumbSchema([
                ['Home', static::SITE_URL], ['Store', static::SITE_URL.'/store'],
            ])],
        ]);
    }

    private static function projectDetail(string $slug): array
    {
        $project = Project::where('is_published', true)->where('slug', $slug)->first();

        if (! $project) {
            return static::projects();
        }

        $loc     = $project->location ? " in {$project->location}" : '';
        $title   = "{$project->title}{$loc} | EXA Engineering Project";
        $desc    = $project->description
            ?: "See how EXA Engineering designed, built and commissioned the {$project->title} project{$loc}, engineered to spec and delivered with on-site oversight in Pakistan.";
        $image   = static::absoluteImage($project->img);

        return static::finalize([
            'title'       => $title,
            'description' => Str::limit(strip_tags($desc), 300),
            'path'        => 'projects/'.$slug,
            'image'       => $image,
            'type'        => 'article',
            'breadcrumbs' => [
                ['Home', static::SITE_URL],
                ['Projects', static::SITE_URL.'/projects'],
                [$project->title, static::SITE_URL.'/projects/'.$slug],
            ],
            'schemas'     => [
                static::projectSchema($project, $image),
                static::breadcrumbSchema([
                    ['Home', static::SITE_URL],
                    ['Projects', static::SITE_URL.'/projects'],
                    [$project->title, static::SITE_URL.'/projects/'.$slug],
                ]),
            ],
        ]);
    }

    private static function blogDetail(string $slug): array
    {
        $post = static::BLOG[$slug] ?? null;

        $title = $post['title'] ?? Str::headline($slug);
        $desc  = $post['description'] ?? 'Engineering insights, guides and project stories from EXA Engineering.';

        return static::finalize([
            'title'       => "{$title} | EXA Insights",
            'description' => $desc,
            'path'        => 'blog/'.$slug,
            'type'        => 'article',
            'breadcrumbs' => [
                ['Home', static::SITE_URL],
                ['Blog', static::SITE_URL.'/blog/'.$slug],
                [$title, static::SITE_URL.'/blog/'.$slug],
            ],
            'schemas'     => [
                static::articleSchema($slug, $title, $desc, $post['date'] ?? null),
                static::breadcrumbSchema([
                    ['Home', static::SITE_URL],
                    [$title, static::SITE_URL.'/blog/'.$slug],
                ]),
            ],
        ]);
    }

    // ---------------------------------------------------------------------
    // Structured data (JSON-LD) builders
    // ---------------------------------------------------------------------

    public static function organizationSchema(): array
    {
        return [
            '@context'    => 'https://schema.org',
            '@type'       => 'Organization',
            '@id'         => static::SITE_URL.'/#organization',
            'name'        => static::LEGAL_NAME,
            'alternateName' => static::SITE_NAME,
            'url'         => static::SITE_URL,
            'logo'        => static::SITE_URL.static::LOGO,
            'image'       => static::SITE_URL.static::DEFAULT_IMG,
            'description' => 'Broad-spectrum engineering firm delivering structural, civil-construction and renewable-energy projects across Pakistan — 700+ projects and 150+ MW of solar delivered across nine industry sectors.',
            'telephone'   => static::PHONE,
            'email'       => static::EMAIL,
            'foundingLocation' => static::CITY.', Pakistan',
            'address'     => static::addressSchema(),
            'areaServed'  => static::SERVICE_AREAS,
            'contactPoint' => [
                '@type'             => 'ContactPoint',
                'telephone'         => static::PHONE,
                'contactType'       => 'sales',
                'areaServed'        => 'PK',
                'availableLanguage' => ['en', 'ur'],
            ],
            'sameAs' => [
                'https://www.facebook.com/exaengineering',
                'https://www.linkedin.com/company/exa-engineering',
                'https://twitter.com/exaengineering',
            ],
        ];
    }

    public static function localBusinessSchema(): array
    {
        return [
            '@context'   => 'https://schema.org',
            '@type'      => ['LocalBusiness', 'GeneralContractor'],
            '@id'        => static::SITE_URL.'/#localbusiness',
            'name'       => static::LEGAL_NAME,
            'image'      => static::SITE_URL.static::DEFAULT_IMG,
            'logo'       => static::SITE_URL.static::LOGO,
            'url'        => static::SITE_URL,
            'telephone'  => static::PHONE,
            'email'      => static::EMAIL,
            'priceRange' => '$$',
            'currenciesAccepted' => 'PKR',
            'address'    => static::addressSchema(),
            'geo'        => [
                '@type'     => 'GeoCoordinates',
                'latitude'  => static::GEO_LAT,
                'longitude' => static::GEO_LNG,
            ],
            'areaServed' => static::SERVICE_AREAS,
            'openingHoursSpecification' => [
                '@type'     => 'OpeningHoursSpecification',
                'dayOfWeek' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                'opens'     => '09:00',
                'closes'    => '18:00',
            ],
        ];
    }

    public static function websiteSchema(): array
    {
        return [
            '@context'        => 'https://schema.org',
            '@type'           => 'WebSite',
            '@id'             => static::SITE_URL.'/#website',
            'url'             => static::SITE_URL,
            'name'            => static::SITE_NAME,
            'inLanguage'      => 'en-PK',
            'publisher'       => ['@id' => static::SITE_URL.'/#organization'],
            'potentialAction' => [
                '@type'       => 'SearchAction',
                'target'      => [
                    '@type'       => 'EntryPoint',
                    'urlTemplate' => static::SITE_URL.'/store?search={search_term_string}',
                ],
                'query-input' => 'required name=search_term_string',
            ],
        ];
    }

    private static function serviceSchemas(): array
    {
        $services = [
            ['Structural Engineering', 'Buildings and load-bearing structures analysed against live seismic, wind and load models, with independent peer review before sign-off.'],
            ['Civil Construction', 'Roads, bridges and underpasses delivered from geotechnical survey through construction oversight and as-built sign-off.'],
            ['Solar & Renewable Energy', 'Industrial and utility-scale photovoltaic arrays with grid-tied integration, net metering and 24/7 performance monitoring.'],
            ['Engineering Consulting', 'Feasibility studies, energy audits and risk-management protocols, with every deliverable peer-reviewed.'],
        ];

        return array_map(fn ($s) => [
            '@context'    => 'https://schema.org',
            '@type'       => 'Service',
            'serviceType' => $s[0],
            'name'        => $s[0],
            'description' => $s[1],
            'provider'    => ['@id' => static::SITE_URL.'/#organization'],
            'areaServed'  => static::SERVICE_AREAS,
        ], $services);
    }

    private static function faqSchema(): array
    {
        $faqs = [
            ['Which disciplines does EXA Engineering cover?', 'Structural and civil construction — roads, bridges, underpasses and buildings — alongside industrial and utility-scale solar, plus engineering consulting.'],
            ['What project sizes do you take on?', 'From single-structure feasibility studies to megawatt-scale solar fields. Every engagement gets the same peer-review process regardless of size.'],
            ['Do you provide construction-phase oversight?', 'Yes. A field engineer stays on site through commissioning, with regular as-built reconciliation against the approved model.'],
            ['Do you handle net metering?', 'Yes. EXA Engineering handles net-metering applications and interconnection studies end-to-end for residential, commercial and industrial systems.'],
            ['Can I finance a solar system?', 'Yes. EXA Engineering offers self-finance, monthly installments, bank-financed EMI plans and zero-investment Power Purchase Agreements.'],
        ];

        return [
            '@context'   => 'https://schema.org',
            '@type'      => 'FAQPage',
            'mainEntity' => array_map(fn ($f) => [
                '@type'          => 'Question',
                'name'           => $f[0],
                'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f[1]],
            ], $faqs),
        ];
    }

    private static function storeSchema(): array
    {
        return [
            '@context'   => 'https://schema.org',
            '@type'      => 'Store',
            'name'       => 'EXA Engineering Solar Store',
            'url'        => static::SITE_URL.'/store',
            'image'      => static::SITE_URL.static::DEFAULT_IMG,
            'telephone'  => static::PHONE,
            'priceRange' => '$$',
            'address'    => static::addressSchema(),
            'department' => ['Solar Panels', 'Solar Inverters', 'Solar Batteries', 'Complete Solar Systems'],
        ];
    }

    private static function projectsItemListSchema(): array
    {
        $projects = Project::where('is_published', true)->orderBy('order')->take(50)->get();

        return [
            '@context'        => 'https://schema.org',
            '@type'           => 'ItemList',
            'name'            => 'EXA Engineering Projects in Pakistan',
            'numberOfItems'   => $projects->count(),
            'itemListElement' => $projects->values()->map(fn (Project $p, int $i) => [
                '@type'    => 'ListItem',
                'position' => $i + 1,
                'name'     => $p->title,
                'url'      => static::SITE_URL.'/projects/'.$p->slug,
            ])->all(),
        ];
    }

    private static function projectSchema(Project $project, string $image): array
    {
        return [
            '@context'    => 'https://schema.org',
            '@type'       => 'CreativeWork',
            'name'        => $project->title,
            'headline'    => $project->detail_title ?: $project->title,
            'description' => Str::limit(strip_tags($project->description ?? ''), 300),
            'image'       => $image,
            'url'         => static::SITE_URL.'/projects/'.$project->slug,
            'locationCreated' => $project->location
                ? ['@type' => 'Place', 'name' => $project->location]
                : null,
            'dateCreated' => $project->completion_date,
            'creator'     => ['@id' => static::SITE_URL.'/#organization'],
            'keywords'    => static::tagKeywords($project->tags),
        ];
    }

    /**
     * Tags may be stored as plain strings or as objects ({label, icon}).
     * Normalise them into a single comma-separated keyword string.
     */
    private static function tagKeywords($tags): ?string
    {
        if (! is_array($tags) || $tags === []) {
            return null;
        }

        $labels = array_filter(array_map(function ($tag) {
            if (is_string($tag)) {
                return $tag;
            }

            if (is_array($tag)) {
                return $tag['label'] ?? $tag['name'] ?? $tag['title'] ?? null;
            }

            return null;
        }, $tags));

        return $labels ? implode(', ', $labels) : null;
    }

    private static function articleSchema(string $slug, string $title, string $desc, ?string $date): array
    {
        return array_filter([
            '@context'         => 'https://schema.org',
            '@type'            => 'Article',
            'headline'         => $title,
            'description'      => $desc,
            'image'            => static::SITE_URL.static::DEFAULT_IMG,
            'url'              => static::SITE_URL.'/blog/'.$slug,
            'datePublished'    => $date,
            'inLanguage'       => 'en-PK',
            'author'           => ['@type' => 'Organization', 'name' => static::LEGAL_NAME],
            'publisher'        => ['@id' => static::SITE_URL.'/#organization'],
            'mainEntityOfPage' => static::SITE_URL.'/blog/'.$slug,
        ], fn ($v) => $v !== null);
    }

    public static function breadcrumbSchema(array $items): array
    {
        return [
            '@context'        => 'https://schema.org',
            '@type'           => 'BreadcrumbList',
            'itemListElement' => array_map(fn ($item, $i) => [
                '@type'    => 'ListItem',
                'position' => $i + 1,
                'name'     => $item[0],
                'item'     => $item[1],
            ], $items, array_keys($items)),
        ];
    }

    private static function addressSchema(): array
    {
        return [
            '@type'           => 'PostalAddress',
            'streetAddress'   => static::STREET,
            'addressLocality' => static::CITY,
            'addressRegion'   => static::REGION,
            'postalCode'      => static::POSTAL,
            'addressCountry'  => static::COUNTRY,
        ];
    }

    // ---------------------------------------------------------------------
    // Helpers
    // ---------------------------------------------------------------------

    /**
     * Normalise a per-page array into the full payload Blade + React consume.
     */
    private static function finalize(array $seo): array
    {
        $path      = trim($seo['path'] ?? '', '/');
        $canonical = static::SITE_URL.($path === '' ? '/' : '/'.$path);

        return array_merge([
            'siteName'    => static::SITE_NAME,
            'title'       => static::SITE_NAME,
            'description' => '',
            'keywords'    => static::GLOBAL_KEYWORDS,
            'canonical'   => $canonical,
            'image'       => static::absoluteImage(static::DEFAULT_IMG),
            'type'        => 'website',
            'robots'      => 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
            'locale'      => static::LOCALE,
            'themeColor'  => static::THEME_COLOR,
            'schemas'     => [],
        ], $seo, ['canonical' => $canonical]);
    }

    /**
     * Resolve any stored image reference to an absolute, crawlable URL.
     */
    public static function absoluteImage(?string $img): string
    {
        if (! $img) {
            return static::SITE_URL.static::DEFAULT_IMG;
        }

        if (Str::startsWith($img, ['http://', 'https://'])) {
            return $img;
        }

        return static::SITE_URL.'/'.ltrim($img, '/');
    }

    private static function title(string $t): string
    {
        return $t;
    }

    /**
     * All public, indexable URLs — consumed by the sitemap generator.
     *
     * @return list<array{loc: string, changefreq: string, priority: string, lastmod?: string}>
     */
    public static function sitemapUrls(): array
    {
        $urls = [
            ['loc' => static::SITE_URL.'/',          'changefreq' => 'weekly',  'priority' => '1.0'],
            ['loc' => static::SITE_URL.'/about',     'changefreq' => 'monthly', 'priority' => '0.8'],
            ['loc' => static::SITE_URL.'/solutions', 'changefreq' => 'monthly', 'priority' => '0.9'],
            ['loc' => static::SITE_URL.'/solar',     'changefreq' => 'monthly', 'priority' => '0.9'],
            ['loc' => static::SITE_URL.'/projects',  'changefreq' => 'weekly',  'priority' => '0.9'],
            ['loc' => static::SITE_URL.'/store',     'changefreq' => 'weekly',  'priority' => '0.9'],
            ['loc' => static::SITE_URL.'/contact',   'changefreq' => 'yearly',  'priority' => '0.7'],
        ];

        foreach (Project::where('is_published', true)->orderBy('order')->get() as $project) {
            $urls[] = [
                'loc'        => static::SITE_URL.'/projects/'.$project->slug,
                'changefreq' => 'monthly',
                'priority'   => '0.7',
                'lastmod'    => optional($project->updated_at)->toAtomString(),
            ];
        }

        foreach (static::BLOG as $slug => $post) {
            $urls[] = [
                'loc'        => static::SITE_URL.'/blog/'.$slug,
                'changefreq' => 'monthly',
                'priority'   => '0.6',
                'lastmod'    => $post['date'].'T00:00:00+05:00',
            ];
        }

        return $urls;
    }
}
