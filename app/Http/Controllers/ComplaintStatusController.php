<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use App\Models\ComplaintStatusHistory;
use App\Models\User;
use Illuminate\Http\Request;

class ComplaintStatusController extends Controller
{
    /**
     * Update complaint status.
     */
    public function store(Request $request, Complaint $complaint)
    {
        // Only staff can update status
        if (!auth()->user()->isStaff()) {
            abort(403, 'Only staff members can update complaint status.');
        }

        $request->validate([
            'status' => 'required|in:submitted,in_process,completed,rejected',
            'notes' => 'nullable|string|max:1000',
        ]);

        $oldStatus = $complaint->status;
        $newStatus = $request->status;

        if ($oldStatus !== $newStatus) {
            $complaint->update(['status' => $newStatus]);

            // Record status change
            ComplaintStatusHistory::create([
                'complaint_id' => $complaint->id,
                'changed_by' => auth()->id(),
                'old_status' => $oldStatus,
                'new_status' => $newStatus,
                'notes' => $request->notes,
            ]);
        }

        return redirect()->route('complaints.show', $complaint)
            ->with('success', '✅ Complaint status updated successfully.');
    }
}