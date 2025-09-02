<?php

use App\Http\Controllers\ComplaintController;
use App\Http\Controllers\ComplaintCommentController;
use App\Http\Controllers\ComplaintStatusController;
use App\Http\Controllers\ComplaintAssignmentController;
use App\Http\Controllers\UserManagementController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Complaint routes
    Route::resource('complaints', ComplaintController::class);
    
    // Complaint status and assignment routes
    Route::post('complaints/{complaint}/status', [ComplaintStatusController::class, 'store'])
        ->name('complaints.status.store');
    Route::post('complaints/{complaint}/assign', [ComplaintAssignmentController::class, 'store'])
        ->name('complaints.assignment.store');
    
    // Complaint comments
    Route::post('complaints/{complaint}/comments', [ComplaintCommentController::class, 'store'])
        ->name('complaints.comments.store');
    Route::delete('comments/{comment}', [ComplaintCommentController::class, 'destroy'])
        ->name('comments.destroy');
    
    // Admin-only routes
    Route::middleware(App\Http\Middleware\EnsureUserIsAdmin::class)->group(function () {
        Route::resource('admin/users', UserManagementController::class)
            ->names([
                'index' => 'admin.users.index',
                'create' => 'admin.users.create',
                'store' => 'admin.users.store',
                'show' => 'admin.users.show',
                'edit' => 'admin.users.edit',
                'update' => 'admin.users.update',
                'destroy' => 'admin.users.destroy',
            ]);
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
