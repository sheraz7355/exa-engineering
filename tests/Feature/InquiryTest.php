<?php

use App\Models\Inquiry;
use App\Models\User;

function inquiryPayload(array $overrides = []): array
{
    return array_merge([
        'name' => 'Ali Khan',
        'email' => 'ali@example.com',
        'phone' => '0300 1234567',
        'subject' => 'Solar quote',
        'message' => 'I would like a quote for a 10kW system.',
        'source' => 'contact',
    ], $overrides);
}

function makeInquiry(array $overrides = []): Inquiry
{
    return Inquiry::create(inquiryPayload($overrides));
}

// ---------------------------------------------------------------- public submit

test('a valid inquiry is stored and returns 201', function () {
    $response = $this->postJson('/api/inquiries', inquiryPayload());

    $response->assertCreated()->assertJsonStructure(['message']);

    expect(Inquiry::count())->toBe(1);

    $inquiry = Inquiry::first();
    expect($inquiry->name)->toBe('Ali Khan')
        ->and($inquiry->email)->toBe('ali@example.com')
        ->and($inquiry->phone)->toBe('0300 1234567')
        ->and($inquiry->subject)->toBe('Solar quote')
        ->and($inquiry->message)->toBe('I would like a quote for a 10kW system.')
        ->and($inquiry->source)->toBe('contact')
        ->and($inquiry->ip)->not->toBeNull()
        ->and($inquiry->read_at)->toBeNull();
});

test('an inquiry needs only one of email or phone', function (array $overrides) {
    $this->postJson('/api/inquiries', inquiryPayload($overrides))->assertCreated();

    expect(Inquiry::count())->toBe(1);
})->with([
    'email only' => [['phone' => null]],
    'phone only' => [['email' => '']],
]);

test('name and message are required', function () {
    $this->postJson('/api/inquiries', inquiryPayload(['name' => '', 'message' => '']))
        ->assertStatus(422)
        ->assertJsonValidationErrors(['name', 'message']);

    expect(Inquiry::count())->toBe(0);
});

test('an inquiry with neither email nor phone is rejected', function () {
    $this->postJson('/api/inquiries', inquiryPayload(['email' => '', 'phone' => '']))
        ->assertStatus(422)
        ->assertJsonValidationErrors(['email', 'phone']);

    expect(Inquiry::count())->toBe(0);
});

test('an invalid email or over-long field is rejected', function () {
    $this->postJson('/api/inquiries', inquiryPayload(['email' => 'not-an-email']))
        ->assertStatus(422)
        ->assertJsonValidationErrors(['email']);

    $this->postJson('/api/inquiries', inquiryPayload(['message' => str_repeat('a', 5001)]))
        ->assertStatus(422)
        ->assertJsonValidationErrors(['message']);

    expect(Inquiry::count())->toBe(0);
});

test('a filled honeypot returns 201 but stores nothing', function () {
    $this->postJson('/api/inquiries', inquiryPayload(['website' => 'http://spam.example']))
        ->assertCreated()
        ->assertJsonStructure(['message']);

    expect(Inquiry::count())->toBe(0);
});

test('an empty honeypot field does not block a real submission', function () {
    $this->postJson('/api/inquiries', inquiryPayload(['website' => '']))->assertCreated();

    expect(Inquiry::count())->toBe(1);
});

test('the public endpoint is rate limited to 6 per minute', function () {
    for ($i = 0; $i < 6; $i++) {
        $this->postJson('/api/inquiries', inquiryPayload())->assertCreated();
    }

    $this->postJson('/api/inquiries', inquiryPayload())->assertStatus(429);

    expect(Inquiry::count())->toBe(6);
});

// ------------------------------------------------------------------------ admin

test('guests cannot use the admin inquiry endpoints', function () {
    $inquiry = makeInquiry();

    $this->getJson('/api/inquiries')->assertUnauthorized();
    $this->postJson("/api/inquiries/{$inquiry->id}/read")->assertUnauthorized();
    $this->deleteJson("/api/inquiries/{$inquiry->id}")->assertUnauthorized();

    // Browser (non-JSON) requests are sent to the admin login page.
    $this->get('/api/inquiries')->assertRedirect('/admin/login');

    expect(Inquiry::count())->toBe(1)
        ->and($inquiry->fresh()->read_at)->toBeNull();
});

test('an admin can list inquiries newest first with stats', function () {
    $old = makeInquiry(['name' => 'Old One']);
    $old->forceFill(['created_at' => now()->subDays(2), 'read_at' => now()])->save();
    $new = makeInquiry(['name' => 'New One']);

    $response = $this->actingAs(User::factory()->create())->getJson('/api/inquiries');

    $response->assertOk()
        ->assertJsonPath('inquiries.total', 2)
        ->assertJsonPath('inquiries.data.0.id', $new->id)
        ->assertJsonPath('inquiries.data.1.id', $old->id)
        ->assertJsonPath('stats.total', 2)
        ->assertJsonPath('stats.unread', 1)
        ->assertJsonPath('stats.today', 1);
});

test('an admin can search and filter unread inquiries', function () {
    makeInquiry(['name' => 'Sara Ahmed', 'email' => 'sara@example.com', 'message' => 'Need a generator']);
    $read = makeInquiry(['name' => 'Bilal', 'phone' => '0321 5550000', 'message' => 'Transformer maintenance']);
    $read->update(['read_at' => now()]);

    $admin = User::factory()->create();

    $this->actingAs($admin)->getJson('/api/inquiries?q=sara')
        ->assertOk()
        ->assertJsonPath('inquiries.total', 1)
        ->assertJsonPath('inquiries.data.0.name', 'Sara Ahmed');

    $this->actingAs($admin)->getJson('/api/inquiries?q=5550000')
        ->assertJsonPath('inquiries.total', 1)
        ->assertJsonPath('inquiries.data.0.name', 'Bilal');

    $this->actingAs($admin)->getJson('/api/inquiries?q=Transformer')
        ->assertJsonPath('inquiries.total', 1)
        ->assertJsonPath('inquiries.data.0.name', 'Bilal');

    $this->actingAs($admin)->getJson('/api/inquiries?unread=1')
        ->assertJsonPath('inquiries.total', 1)
        ->assertJsonPath('inquiries.data.0.name', 'Sara Ahmed')
        ->assertJsonPath('stats.total', 2); // stats ignore the filters
});

test('an admin can mark an inquiry read and unread', function () {
    $inquiry = makeInquiry();
    $admin = User::factory()->create();

    // No "read" field: toggles.
    $this->actingAs($admin)->postJson("/api/inquiries/{$inquiry->id}/read")->assertOk();
    expect($inquiry->fresh()->read_at)->not->toBeNull();

    $this->actingAs($admin)->postJson("/api/inquiries/{$inquiry->id}/read")->assertOk();
    expect($inquiry->fresh()->read_at)->toBeNull();

    // Explicit "read" field: sets.
    $this->actingAs($admin)->postJson("/api/inquiries/{$inquiry->id}/read", ['read' => true])->assertOk();
    $this->actingAs($admin)->postJson("/api/inquiries/{$inquiry->id}/read", ['read' => true])->assertOk();
    expect($inquiry->fresh()->read_at)->not->toBeNull();

    $this->actingAs($admin)->postJson("/api/inquiries/{$inquiry->id}/read", ['read' => false])->assertOk();
    expect($inquiry->fresh()->read_at)->toBeNull();
});

test('an admin can delete an inquiry', function () {
    $inquiry = makeInquiry();

    $this->actingAs(User::factory()->create())
        ->deleteJson("/api/inquiries/{$inquiry->id}")
        ->assertOk();

    expect(Inquiry::count())->toBe(0);
});
