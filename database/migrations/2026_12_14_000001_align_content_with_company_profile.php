<?php

use Database\Seeders\ProjectSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Bring already-seeded rows in line with EXA's company profile: project
 * names and capacities, contact number and product description. Only rows
 * still holding the original seeded values change, so edits made in the admin
 * are kept. Fresh databases get the new data from the seeders.
 */
return new class extends Migration
{
    /** New slug => [old slug, old detail title] */
    private const PROJECTS = [
        'bashir-sons-steel' => ['bashir-sons-steel', 'Bashir Sons Steel Industry 5 MWp Solar Installation'],
        'alfatah-steel' => ['al-fateh-steel', 'Al Fateh Steel Mill 6 MWp Solar Installation'],
        'hajvery-foods' => ['hajvery-foods', 'Hajvery Foods 1.2 MWp Solar Installation'],
        'gourmet-oil-ghee-mill' => ['gourmet-bakeries', 'Gourmet Bakeries 3.5 MWp Multi-Branch Solar System'],
        'azan-flour-mills' => ['azaan-flour-mill', 'Azaan Flour Mill Solar Installation'],
    ];

    public function up(): void
    {
        foreach (ProjectSeeder::projects() as $project) {
            if (! isset(self::PROJECTS[$project['slug']])) {
                continue;
            }
            [$slug, $title] = self::PROJECTS[$project['slug']];

            // The profile lists no testimonial for some projects: clear the old one.
            $project += array_fill_keys(
                ['testimonial_quote', 'testimonial_name', 'testimonial_role', 'testimonial_img'], null,
            );

            DB::table('projects')->where('slug', $slug)->where('detail_title', $title)->update([
                ...array_map(fn ($v) => is_array($v) ? json_encode($v) : $v, $project),
                'updated_at' => now(),
            ]);
        }

        // Not in the profile's list of projects in progress. Hidden, not deleted.
        DB::table('projects')
            ->where('slug', 'bashir-sons-ongoing')
            ->where('detail_title', 'Bashir Sons Steel Industry 10 MWp Ongoing Expansion')
            ->update(['is_published' => false, 'updated_at' => now()]);

        DB::table('settings')
            ->where('key', 'whatsapp_default_number')
            ->where('value', '03141444880')
            ->update(['value' => '03062935768', 'updated_at' => now()]);

        $old = 'Exa Engineering (Private) Limited — structural, civil & solar engineering company.';
        $row = DB::table('settings')->where('key', 'default_product_description')->first();
        if ($row && str_contains((string) $row->value, $old)) {
            DB::table('settings')->where('id', $row->id)->update([
                'value' => str_replace($old, 'Exa Engineering (Pvt.) Ltd., a solar energy solutions company.', $row->value),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        // Content change only; edit the projects and settings in the admin instead.
    }
};
