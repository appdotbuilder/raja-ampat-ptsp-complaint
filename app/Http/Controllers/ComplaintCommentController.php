<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use App\Models\ComplaintComment;
use Illuminate\Http\Request;

class ComplaintCommentController extends Controller
{
    /**
     * Store a newly created comment.
     */
    public function store(Request $request, Complaint $complaint)
    {
        // Check if user can comment on this complaint
        if (auth()->user()->isUser() && $complaint->user_id !== auth()->id()) {
            abort(403, 'You can only comment on your own complaints.');
        }

        $request->validate([
            'comment' => 'required|string|max:1000',
            'is_internal' => 'boolean',
        ]);

        // Only staff can add internal notes
        $isInternal = auth()->user()->isStaff() && $request->boolean('is_internal');

        ComplaintComment::create([
            'complaint_id' => $complaint->id,
            'user_id' => auth()->id(),
            'comment' => $request->comment,
            'is_internal' => $isInternal,
        ]);

        $messageType = $isInternal ? 'Internal note' : 'Comment';
        
        return redirect()->route('complaints.show', $complaint)
            ->with('success', "💬 {$messageType} added successfully.");
    }

    /**
     * Remove the specified comment.
     */
    public function destroy(ComplaintComment $comment)
    {
        $complaint = $comment->complaint;
        
        // Only comment author or admin can delete
        if ($comment->user_id !== auth()->id() && !auth()->user()->isAdmin()) {
            abort(403, 'You can only delete your own comments.');
        }

        $comment->delete();

        return redirect()->route('complaints.show', $complaint)
            ->with('success', '🗑️ Comment deleted successfully.');
    }
}