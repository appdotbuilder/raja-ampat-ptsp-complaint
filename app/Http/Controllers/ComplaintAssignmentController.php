<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use App\Models\ComplaintStatusHistory;
use App\Models\User;
use Illuminate\Http\Request;

class ComplaintAssignmentController extends Controller
{
    /**
     * Assign complaint to staff member.
     */
    public function store(Request $request, Complaint $complaint)
    {
        // Only staff can assign complaints
        if (!auth()->user()->isStaff()) {
            abort(403, 'Only staff members can assign complaints.');
        }

        $request->validate([
            'assigned_to' => 'required|exists:users,id',
        ]);

        $assignedUser = User::find($request->assigned_to);
        
        if (!$assignedUser->isStaff()) {
            return back()->withErrors(['assigned_to' => 'Can only assign to staff members.']);
        }

        $complaint->update(['assigned_to' => $request->assigned_to]);

        // Record assignment in status history
        ComplaintStatusHistory::create([
            'complaint_id' => $complaint->id,
            'changed_by' => auth()->id(),
            'old_status' => $complaint->status,
            'new_status' => $complaint->status,
            'notes' => "Assigned to {$assignedUser->name}",
        ]);

        return redirect()->route('complaints.show', $complaint)
            ->with('success', "👤 Complaint assigned to {$assignedUser->name} successfully.");
    }
}