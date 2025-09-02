<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Complaint>
 */
class ComplaintFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'assigned_to' => fake()->boolean(30) ? User::factory()->state(['role' => 'petugas']) : null,
            'permit_type' => fake()->randomElement([
                'Izin Usaha Mikro Kecil',
                'Izin Mendirikan Bangunan',
                'Izin Gangguan (HO)',
                'Izin Usaha Perdagangan',
                'Izin Tempat Usaha',
                'Izin Lingkungan',
                'Izin Keramaian'
            ]),
            'permit_number' => fake()->regexify('IZ/[0-9]{4}/[0-9]{2}/[0-9]{4}'),
            'problem_description' => fake()->paragraphs(3, true),
            'reporter_name' => fake()->name(),
            'contact_phone' => fake()->phoneNumber(),
            'contact_email' => fake()->safeEmail(),
            'status' => fake()->randomElement(['submitted', 'in_process', 'completed', 'rejected']),
            'document_attachments' => fake()->boolean(60) ? [
                fake()->word() . '.pdf',
                fake()->word() . '.jpg'
            ] : null,
        ];
    }

    /**
     * Indicate that the complaint is submitted.
     */
    public function submitted(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'submitted',
            'assigned_to' => null,
        ]);
    }

    /**
     * Indicate that the complaint is in process.
     */
    public function inProcess(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'in_process',
            'assigned_to' => User::factory()->state(['role' => 'petugas']),
        ]);
    }

    /**
     * Indicate that the complaint is completed.
     */
    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'completed',
            'assigned_to' => User::factory()->state(['role' => 'petugas']),
        ]);
    }

    /**
     * Indicate that the complaint is rejected.
     */
    public function rejected(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'rejected',
            'assigned_to' => User::factory()->state(['role' => 'petugas']),
        ]);
    }
}