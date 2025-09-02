<?php

namespace Database\Factories;

use App\Models\Complaint;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ComplaintStatusHistory>
 */
class ComplaintStatusHistoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $statuses = ['submitted', 'in_process', 'completed', 'rejected'];
        $oldStatus = fake()->randomElement($statuses);
        $newStatus = fake()->randomElement(array_diff($statuses, [$oldStatus]));

        return [
            'complaint_id' => Complaint::factory(),
            'changed_by' => User::factory()->state(['role' => fake()->randomElement(['petugas', 'admin'])]),
            'old_status' => $oldStatus,
            'new_status' => $newStatus,
            'notes' => fake()->boolean(70) ? fake()->sentence() : null,
        ];
    }
}