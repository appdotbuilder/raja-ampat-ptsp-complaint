<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\Complaint
 *
 * @property int $id
 * @property int $user_id
 * @property int|null $assigned_to
 * @property string $permit_type
 * @property string $permit_number
 * @property string $problem_description
 * @property string $reporter_name
 * @property string $contact_phone
 * @property string $contact_email
 * @property string $status
 * @property array|null $document_attachments
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @property-read \App\Models\User $user
 * @property-read \App\Models\User|null $assignedUser
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ComplaintStatusHistory> $statusHistories
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ComplaintComment> $comments
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint query()
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereAssignedTo($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereContactEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereContactPhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereDocumentAttachments($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint wherePermitNumber($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint wherePermitType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereProblemDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereReporterName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Complaint whereUserId($value)
 * @method static \Database\Factories\ComplaintFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Complaint extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'assigned_to',
        'permit_type',
        'permit_number',
        'problem_description',
        'reporter_name',
        'contact_phone',
        'contact_email',
        'status',
        'document_attachments',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'document_attachments' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the user who filed the complaint.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the user assigned to handle the complaint.
     */
    public function assignedUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    /**
     * Get the status history for this complaint.
     */
    public function statusHistories(): HasMany
    {
        return $this->hasMany(ComplaintStatusHistory::class)->orderBy('created_at', 'desc');
    }

    /**
     * Get the comments for this complaint.
     */
    public function comments(): HasMany
    {
        return $this->hasMany(ComplaintComment::class)->orderBy('created_at', 'asc');
    }

    /**
     * Get the status label with emoji.
     */
    public function getStatusLabelAttribute(): string
    {
        return match($this->status) {
            'submitted' => '📝 Submitted',
            'in_process' => '⚙️ In Process',
            'completed' => '✅ Completed',
            'rejected' => '❌ Rejected',
            default => $this->status,
        };
    }

    /**
     * Get the status color for UI.
     */
    public function getStatusColorAttribute(): string
    {
        return match($this->status) {
            'submitted' => 'blue',
            'in_process' => 'yellow',
            'completed' => 'green',
            'rejected' => 'red',
            default => 'gray',
        };
    }
}