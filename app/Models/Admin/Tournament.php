<?php

namespace App\Models\Admin;

use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Tournament extends Model
{
    /** @use HasFactory<\Database\Factories\Admin\TournamentFactory> */
    use HasFactory;

    protected $fillable = [
        'nombre',
        'user_id',
        'fecha_inicio',
        'fase_actual',
        'estado',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function scopeVisibleTo(Builder $query, User $user): Builder
    {
        if ($user->hasRole('root')) {
            return $query;
        }

        return $query->where('user_id', $user->id);
    }

    protected function nombre(): Attribute
    {
        return Attribute::make(
            get: fn(string $value) => ucfirst($value),
        );
    }
    protected function fechaInicio(): Attribute
    {
        return Attribute::make(
            get: fn(string $value) => $value ? Carbon::parse($value)->format('d/m/Y') : null,
        );
    }
    protected function faseActual(): Attribute
    {
        return Attribute::make(
            get: fn(string $value) => ucfirst($value),
        );
    }
}
