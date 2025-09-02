<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\ComplaintStatusHistory
 *
 * @property int $id
 * @property int $complaint_id
 * @property int $changed_by
 * @property string $old_status
 * @property string $new_status
 * @property string|null $notes
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @property-read \App\Models\Complaint $complaint
 * @property-read \App\Models\User $changedBy
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory query()
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereChangedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereComplaintId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereNewStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereOldStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ComplaintStatusHistory whereUpdatedAt($value)
 * @method static \Database\Factories\ComplaintStatusHistoryFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class ComplaintStatusHistory extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'complaint_id',
        'changed_by',
        'old_status',
        'new_status',
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the complaint this history belongs to.
     */
    public function complaint(): BelongsTo
    {
        return $this->belongsTo(Complaint::class);
    }

    /**
     * Get the user who changed the status.
     */
    public function changedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'changed_by');
    }
}