<?php

namespace App\Http\Controllers;

use App\Models\Inquiry;
use Illuminate\Http\Request;

/**
 * Website contact-form inquiries: public submit + admin inbox.
 */
class InquiryController extends Controller
{
    private const SUCCESS = 'Thank you! Your message has been received. We will get back to you shortly.';

    /** Public: a visitor submitted one of the website contact forms. */
    public function store(Request $request)
    {
        // Honeypot: real visitors never see the "website" field, bots fill it.
        // Answer exactly like a real success so they don't learn to adapt.
        if (filled($request->input('website'))) {
            return response()->json(['message' => self::SUCCESS], 201);
        }

        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'nullable|required_without:phone|email|max:160',
            'phone' => 'nullable|required_without:email|string|max:40',
            'subject' => 'nullable|string|max:160',
            'message' => 'required|string|max:5000',
            'source' => 'nullable|string|max:60',
        ], [
            'email.required_without' => 'Please provide an email address or a phone number.',
            'phone.required_without' => 'Please provide a phone number or an email address.',
        ]);

        Inquiry::create($data + ['ip' => $request->ip()]);

        return response()->json(['message' => self::SUCCESS], 201);
    }

    /** Admin: paginated inbox, newest first. */
    public function index(Request $request)
    {
        $query = Inquiry::query()->latest()->latest('id');

        if ($request->boolean('unread')) {
            $query->whereNull('read_at');
        }
        if ($q = trim((string) $request->query('q'))) {
            $query->where(fn ($w) => $w
                ->where('name', 'like', "%{$q}%")
                ->orWhere('email', 'like', "%{$q}%")
                ->orWhere('phone', 'like', "%{$q}%")
                ->orWhere('message', 'like', "%{$q}%"));
        }

        $inquiries = $query->paginate($request->integer('per_page', 10))->appends($request->query());

        // Global stats, independent of the active filters.
        $stats = [
            'total' => Inquiry::count(),
            'unread' => Inquiry::whereNull('read_at')->count(),
            'today' => Inquiry::whereDate('created_at', today())->count(),
        ];

        return response()->json(['inquiries' => $inquiries, 'stats' => $stats]);
    }

    /**
     * Admin: mark read / unread. Send {"read": true|false} to set it
     * explicitly; with no "read" field the current state is toggled.
     */
    public function markRead(Request $request, Inquiry $inquiry)
    {
        $read = $request->has('read') ? $request->boolean('read') : $inquiry->read_at === null;

        $inquiry->update(['read_at' => $read ? ($inquiry->read_at ?? now()) : null]);

        return response()->json(['message' => $read ? 'Marked as read' : 'Marked as unread', 'inquiry' => $inquiry]);
    }

    public function destroy(Inquiry $inquiry)
    {
        $inquiry->delete();

        return response()->json(['message' => 'Inquiry deleted']);
    }
}
