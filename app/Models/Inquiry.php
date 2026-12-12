<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * A message a visitor sent through one of the public website contact forms.
 */
class Inquiry extends Model
{
    protected $fillable = [
        'name', 'email', 'phone', 'subject', 'message', 'source', 'ip', 'read_at',
    ];

    protected function casts(): array
    {
        return [
            'read_at' => 'datetime',
        ];
    }
}
