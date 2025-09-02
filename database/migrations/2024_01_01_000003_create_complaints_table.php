<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('complaints', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('assigned_to')->nullable()->constrained('users')->onDelete('set null');
            $table->string('permit_type');
            $table->string('permit_number');
            $table->text('problem_description');
            $table->string('reporter_name');
            $table->string('contact_phone');
            $table->string('contact_email');
            $table->enum('status', ['submitted', 'in_process', 'completed', 'rejected'])->default('submitted');
            $table->json('document_attachments')->nullable();
            $table->timestamps();
            
            // Indexes for performance
            $table->index('user_id');
            $table->index('assigned_to');
            $table->index('status');
            $table->index('permit_type');
            $table->index(['status', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('complaints');
    }
};