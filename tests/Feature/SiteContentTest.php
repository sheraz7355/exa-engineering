<?php

use App\Models\Setting;
use App\Models\User;
use App\Support\SiteContent;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->admin = User::factory()->create();
});

it('keeps the content editor behind the admin login', function () {
    $this->getJson('/api/content')->assertUnauthorized();
    $this->putJson('/api/content/hero', ['values' => ['title' => 'Hacked']])->assertUnauthorized();

    expect(SiteContent::overrides())->toBe([]);
});

it('stores only the changed fields and shares them with the public pages', function () {
    $hero = SiteContent::defaults()['hero'];

    $this->actingAs($this->admin)
        ->putJson('/api/content/hero', ['values' => [...$hero, 'title' => 'A New Headline']])
        ->assertOk()
        ->assertJsonPath('title', 'A New Headline')
        ->assertJsonPath('text', $hero['text']);

    expect(json_decode(Setting::get('content.hero'), true))->toBe(['title' => 'A New Headline']);

    $this->get('/')->assertInertia(fn (Assert $page) => $page
        ->where('content.hero', ['title' => 'A New Headline']));
});

it('forgets a section once it matches the built-in text again', function () {
    Setting::set('content.hero', json_encode(['title' => 'Temporary']));

    $this->actingAs($this->admin)
        ->putJson('/api/content/hero', ['values' => SiteContent::defaults()['hero']])
        ->assertOk();

    expect(Setting::query()->where('key', 'content.hero')->exists())->toBeFalse();
});

it('saves the calculator rates as numbers', function () {
    $this->actingAs($this->admin)
        ->putJson('/api/content/calculator', ['values' => [
            'offsetPercent' => '80',
            'peakSunHours' => 'lots',
            'tariffs' => [['units' => '0', 'rate' => '30'], ['units' => '500', 'rate' => '62.5']],
            'presets' => [20000, '50000'],
        ]])
        ->assertOk()
        ->assertJsonPath('offsetPercent', 80)
        ->assertJsonPath('peakSunHours', 4.8)
        ->assertJsonPath('tariffs', [['units' => 0, 'rate' => 30], ['units' => 500, 'rate' => 62.5]])
        ->assertJsonPath('presets', [20000, 50000]);
});

it('drops unknown fields and blank rows and fills gaps in the rest', function () {
    $this->actingAs($this->admin)
        ->putJson('/api/content/leadership', ['values' => [
            'surprise' => 'x',
            'title' => ['not', 'text'],
            'people' => [['name' => 'New Person', 'extra' => 1], ['name' => '', 'role' => ''], 'nonsense'],
        ]])
        ->assertOk();

    expect(json_decode(Setting::get('content.leadership'), true))->toBe([
        'people' => [['name' => 'New Person', 'role' => '', 'photo' => '', 'bio' => '']],
    ]);
});

it('lets a text be cleared and a list be emptied', function () {
    $this->actingAs($this->admin)
        ->putJson('/api/content/portfolio', ['values' => ['intro' => '', 'inProgress' => []]])
        ->assertOk()
        ->assertJsonPath('intro', '')
        ->assertJsonPath('inProgress', []);
});

it('rejects a section that does not exist', function () {
    $this->actingAs($this->admin)->putJson('/api/content/nope', ['values' => []])->assertNotFound();
});

it('keeps website content out of the settings screen', function () {
    Setting::set('content.hero', json_encode(['title' => 'Kept']));

    $this->actingAs($this->admin)->getJson('/api/settings')->assertJsonMissing(['content.hero']);
    $this->actingAs($this->admin)
        ->putJson('/api/settings', ['settings' => ['content.hero' => '{"title":"Overwritten"}']])
        ->assertOk();

    expect(SiteContent::section('hero')['title'])->toBe('Kept');
});

it('uses edited contact details in the search engine tags', function () {
    Setting::set('content.company', json_encode(['phone' => '+92 300 0000000']));

    $this->get('/contact')->assertOk()->assertSee('+92 300 0000000');
});

it('renders every public page without saved content', function (string $url) {
    $this->get($url)->assertOk()->assertInertia(fn (Assert $page) => $page->where('content', []));
})->with(['/', '/about', '/solutions', '/solar', '/projects', '/contact']);

it('offers an editor field for everything in the content file', function () {
    // Guards against text that is shown on the site but missing from the admin.
    // The calculator's block is shared with Solarkon and lives in contentFields.js.
    $schema = file_get_contents(resource_path('js/data/contentSchema.js'))
        .file_get_contents(resource_path('js/lib/contentFields.js'));

    foreach (SiteContent::defaults() as $section => $fields) {
        if ($section === 'pages') {
            foreach (array_keys($fields) as $key) {
                expect($schema)->toContain('banner("'.preg_replace('/(Title|Text)$/', '', $key).'")');
            }

            continue;
        }
        expect(str_contains($schema, "section: \"{$section}\"") || str_contains($schema, "from(\"{$section}\""))
            ->toBeTrue("{$section} has no block");
        foreach (array_keys($fields) as $key) {
            expect(str_contains($schema, "\"{$key}\""))->toBeTrue("{$section}.{$key} has no editor field");
        }
    }
});
