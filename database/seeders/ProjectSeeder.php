<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        foreach (self::projects() as $data) {
            Project::updateOrCreate(['slug' => $data['slug']], $data);
        }
    }

    /**
     * Completed projects EXA has site photos for. Capacities and structures
     * come from the company profile; the full list is the "portfolio" section
     * of resources/content/site.json.
     *
     * @return list<array<string, mixed>>
     */
    public static function projects(): array
    {
        $industrial = '/images/clients.webp';

        return [
            [
                'slug' => 'bashir-sons-steel',
                'img' => '/images/vibrant_images/bashirsons1.webp',
                'title' => 'Bashir Sons Steel',
                'detail_title' => 'Bashir Sons Steel 7 MWp Solar Installation',
                'location' => 'Kala Shah Kaku, Pakistan',
                'description' => "A 7 MWp solar plant on elevated and P2 structures for one of Pakistan's leading steel producers, and our largest completed installation.",
                'completion_date' => 'Completed',
                'tags' => [
                    ['icon' => 'zap', 'text' => '7 MWp'],
                    ['icon' => 'building', 'text' => 'Steel Industry'],
                    ['icon' => 'sun', 'text' => 'Elevated & P2 Structure'],
                ],
                'overview' => 'EXA Engineering installed a 7 MWp solar plant for Bashir Sons Steel, combining elevated and P2 mounting structures to make full use of the site. It is designed around the high, continuous energy demand of steel manufacturing.',
                'objectives' => 'Supply a heavy industrial load with megawatt-scale solar and reduce reliance on expensive grid electricity.',
                'objectives_list' => ['7 MWp solar array design and installation', 'Elevated and P2 mounting structures', 'Integration with the existing electrical supply'],
                'results' => ['Lower electricity costs for steel production', 'Greater long-term energy security'],
                'delivered' => [
                    ['title' => '7 MWp Solar Plant', 'desc' => 'Industrial solar plant on elevated and P2 structures.'],
                ],
                'impact' => "Megawatt-scale clean energy at work in Pakistan's steel industry.",
                'testimonial_quote' => 'Exa Engineering delivered a massive solar solution that powers our entire steel operation. The savings and reliability have exceeded our expectations.',
                'testimonial_name' => 'Bashir Sons Operations Director',
                'testimonial_role' => 'Steel Industry, Kala Shah Kaku',
                'testimonial_img' => $industrial,
                'gallery' => [
                    '/images/vibrant_images/bashirsons1.webp',
                    '/images/vibrant_images/bashirsons2.webp',
                    '/images/vibrant_images/bashirsons4.webp',
                    '/images/vibrant_images/bashirsons6.webp',
                ],
                'order' => 1,
            ],
            [
                'slug' => 'alfatah-steel',
                'img' => '/images/vibrant_images/DJI_0288.webp',
                'title' => 'Alfatah Steel Industry',
                'detail_title' => 'Alfatah Steel Industry 5 MWp Solar Installation',
                'location' => 'Daska, Sialkot',
                'description' => 'A 5 MWp ground-mounted solar plant on P2 structure, built to offset the heavy electrical load of steel production.',
                'completion_date' => 'Completed',
                'tags' => [
                    ['icon' => 'zap', 'text' => '5 MWp'],
                    ['icon' => 'building', 'text' => 'Steel Industry'],
                    ['icon' => 'sun', 'text' => 'Ground P2 Structure'],
                ],
                'overview' => "EXA Engineering installed a 5 MWp ground-mounted solar plant on P2 structure for Alfatah Steel Industry, designed around the mill's heavy, continuous load.",
                'objectives' => 'Offset heavy industrial energy consumption with megawatt-scale solar.',
                'objectives_list' => ['5 MWp solar array design and installation', 'Ground-mounted P2 structure', 'Integration with the existing electrical supply'],
                'results' => ['Reduced dependence on grid electricity', 'Lower operating costs for steel production'],
                'delivered' => [
                    ['title' => '5 MWp Solar Plant', 'desc' => 'Ground-mounted industrial solar plant on P2 structure.'],
                ],
                'impact' => "Extending megawatt-scale solar further into Pakistan's steel sector.",
                'gallery' => ['/images/vibrant_images/DJI_0288.webp'],
                'order' => 2,
            ],
            [
                'slug' => 'hajvery-foods',
                'img' => '/images/vibrant_images/hajvery.webp',
                'title' => 'Hajvery Foods',
                'detail_title' => 'Hajvery Foods 1.2 MWp Solar Installation',
                'location' => 'Daska, Sialkot',
                'description' => 'A 1.2 MWp elevated-structure solar plant for a food processing facility, supporting processing, packaging, and cold storage.',
                'completion_date' => 'Completed',
                'tags' => [
                    ['icon' => 'zap', 'text' => '1.2 MWp'],
                    ['icon' => 'building', 'text' => 'Food Processing'],
                    ['icon' => 'sun', 'text' => 'Elevated Structure'],
                ],
                'overview' => 'EXA Engineering installed a 1.2 MWp solar plant on elevated structure for Hajvery Foods, powering production lines, packaging units, and cold storage while cutting energy costs.',
                'objectives' => 'Meet the high energy demands of food processing with reliable, cost-effective solar power.',
                'objectives_list' => ['1.2 MWp solar array design and installation', 'Elevated mounting structure', 'Support for temperature-sensitive operations'],
                'results' => ['Reduced energy overheads', 'Reliable power for temperature-sensitive operations'],
                'delivered' => [
                    ['title' => '1.2 MWp Solar Plant', 'desc' => 'Industrial solar plant on elevated structure.'],
                ],
                'impact' => "Supporting cleaner food production in Pakistan's processing industry.",
                'testimonial_quote' => "The solar system from EXA Engineering has transformed our processing facility's energy profile. Reliable power and significant savings.",
                'testimonial_name' => 'Hajvery Foods Plant Manager',
                'testimonial_role' => 'Food Industry, Daska',
                'testimonial_img' => $industrial,
                'gallery' => [
                    '/images/vibrant_images/hajvery.webp',
                    '/images/vibrant_images/hajvery1.webp',
                    '/images/vibrant_images/hajvery8.webp',
                ],
                'order' => 3,
            ],
            [
                'slug' => 'gourmet-oil-ghee-mill',
                'img' => '/images/vibrant_images/gourmet.webp',
                'title' => 'Gourmet Oil & Ghee Mill',
                'detail_title' => 'Gourmet Oil & Ghee Mill 1 MWp Solar Installation',
                'location' => 'Pakistan',
                'description' => "A 1 MWp solar plant on P2 structure for one of Pakistan's best-known food groups.",
                'completion_date' => 'Completed',
                'tags' => [
                    ['icon' => 'zap', 'text' => '1 MWp'],
                    ['icon' => 'building', 'text' => 'Food Industry'],
                    ['icon' => 'sun', 'text' => 'P2 Structure'],
                ],
                'overview' => 'EXA Engineering installed a 1 MWp solar plant on P2 structure for the Gourmet Oil & Ghee Mill, reducing the cost of powering continuous production.',
                'objectives' => 'Provide reliable, cost-effective power for edible oil and ghee production.',
                'objectives_list' => ['1 MWp solar array design and installation', 'P2 mounting structure', 'Integration with the existing electrical supply'],
                'results' => ['Lower electricity costs', 'Reduced dependence on grid electricity'],
                'delivered' => [
                    ['title' => '1 MWp Solar Plant', 'desc' => 'Industrial solar plant on P2 structure.'],
                ],
                'impact' => 'Helping the food industry operate on reliable, clean energy.',
                'gallery' => [
                    '/images/vibrant_images/gourmet.webp',
                    '/images/vibrant_images/gourmet1.webp',
                    '/images/vibrant_images/gourmet4.webp',
                    '/images/vibrant_images/gourmet6.webp',
                ],
                'order' => 4,
            ],
            [
                'slug' => 'azan-flour-mills',
                'img' => '/images/solar-panels-closeup.webp',
                'title' => 'Azan Flour Mills',
                'detail_title' => 'Azan Flour Mills 500 kWp Solar Installation',
                'location' => 'Pakistan',
                'description' => 'A 500 kWp solar system on P2 structure, powering grinding, packaging, and storage at a flour milling facility.',
                'completion_date' => 'Completed',
                'tags' => [
                    ['icon' => 'zap', 'text' => '500 kWp'],
                    ['icon' => 'building', 'text' => 'Flour Milling'],
                    ['icon' => 'sun', 'text' => 'P2 Structure'],
                ],
                'overview' => 'EXA Engineering installed a 500 kWp solar system on P2 structure for Azan Flour Mills, supplying milling operations with clean energy and reducing operating costs.',
                'objectives' => 'Power flour milling with solar and reduce dependence on grid electricity.',
                'objectives_list' => ['500 kWp solar array design and installation', 'P2 mounting structure', 'Integration with the existing electrical supply'],
                'results' => ['Reduced energy costs', 'Reliable power for milling operations'],
                'delivered' => [
                    ['title' => '500 kWp Solar System', 'desc' => 'Commercial solar system on P2 structure.'],
                ],
                'impact' => 'Supporting flour production with sustainable energy.',
                'testimonial_quote' => "EXA Engineering's solar solution keeps our flour mill running efficiently. Reliable power and great savings.",
                'testimonial_name' => 'Azan Flour Mills Management',
                'testimonial_role' => 'Flour Milling, Pakistan',
                'testimonial_img' => $industrial,
                'gallery' => [],
                'order' => 5,
            ],
        ];
    }
}
