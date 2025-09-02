<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\ComplaintComment
 *
 * @property int $id
 * @property int $complaint_id
 * @property int $user_id
 * @property string $comment
 * @property bool $is_internal
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @property-read \App\Models\Complaint $complaint
 * @property-read \App\Models\User $user
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment query()
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment whereComment($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment whereComplaintId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment whereIsInternal($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintComment whereUserId($value)
 * @method static \Database\Factories\ComplaintCommentFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class ComplaintComment extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'complaint_id',
        'user_id',
        'comment',
        'is_internal',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_internal' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the complaint this comment belongs to.
     */
    public function complaint(): BelongsTo
    {
        return $this->belongsTo(Complaint::class);
    }

    /**
     * Get the user who made the comment.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}