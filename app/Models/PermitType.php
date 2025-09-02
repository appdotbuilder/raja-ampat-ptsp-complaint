<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * App\Models\PermitType
 *
 * @property int $id
 * @property string $name
 * @property string|null $description
 * @property bool $is_active
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType query()
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PermitType active()
 * @method static \Database\Factories\PermitTypeFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class PermitType extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'description',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_active' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Scope a query to only include active permit types.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}