<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreComplaintRequest;
use App\Http\Requests\UpdateComplaintRequest;
use App\Models\Complaint;
use App\Models\ComplaintStatusHistory;
use App\Models\PermitType;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ComplaintController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isUser()) {
            // Users see only their complaints
            $complaints = Complaint::with(['assignedUser', 'statusHistories.changedBy'])
                ->where('user_id', $user->id)
                ->latest()
                ->paginate(10);
        } else {
            // Staff see all complaints
            $complaints = Complaint::with(['user', 'assignedUser', 'statusHistories.changedBy'])
                ->latest()
                ->paginate(10);
        }
        
        return Inertia::render('complaints/index', [
            'complaints' => $complaints,
            'canManageAll' => $user->isStaff(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $permitTypes = PermitType::active()->get();
        
        return Inertia::render('complaints/create', [
            'permitTypes' => $permitTypes,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreComplaintRequest $request)
    {
        $complaint = Complaint::create([
            ...$request->validated(),
            'user_id' => auth()->id(),
        ]);

        // Create initial status history
        ComplaintStatusHistory::create([
            'complaint_id' => $complaint->id,
            'changed_by' => auth()->id(),
            'old_status' => '',
            'new_status' => 'submitted',
            'notes' => 'Complaint submitted by user',
        ]);

        return redirect()->route('complaints.show', $complaint)
            ->with('success', '🎉 Complaint submitted successfully! You will receive updates on the progress.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Complaint $complaint)
    {
        // Check if user can view this complaint
        if (auth()->user()->isUser() && $complaint->user_id !== auth()->id()) {
            abort(403, 'You can only view your own complaints.');
        }

        $complaint->load([
            'user',
            'assignedUser',
            'statusHistories.changedBy',
            'comments.user'
        ]);

        // Get staff users for assignment dropdown (staff only)
        $staffUsers = auth()->user()->isStaff() 
            ? User::whereIn('role', ['petugas', 'admin'])->get()
            : [];

        return Inertia::render('complaints/show', [
            'complaint' => $complaint,
            'staffUsers' => $staffUsers,
            'canManage' => auth()->user()->isStaff(),
            'canDelete' => auth()->user()->isAdmin(),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Complaint $complaint)
    {
        // Only admins can edit complaints
        if (!auth()->user()->isAdmin()) {
            abort(403, 'Only administrators can edit complaints.');
        }

        $permitTypes = PermitType::active()->get();
        
        return Inertia::render('complaints/edit', [
            'complaint' => $complaint,
            'permitTypes' => $permitTypes,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateComplaintRequest $request, Complaint $complaint)
    {
        // Only admins can update complaints
        if (!auth()->user()->isAdmin()) {
            abort(403, 'Only administrators can update complaints.');
        }

        $complaint->update($request->validated());

        return redirect()->route('complaints.show', $complaint)
            ->with('success', '📝 Complaint updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Complaint $complaint)
    {
        // Only admins can delete complaints
        if (!auth()->user()->isAdmin()) {
            abort(403, 'Only administrators can delete complaints.');
        }

        $complaint->delete();

        return redirect()->route('complaints.index')
            ->with('success', '🗑️ Complaint deleted successfully.');
    }


}