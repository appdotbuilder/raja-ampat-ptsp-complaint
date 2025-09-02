<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\PermitType>
 */
class PermitTypeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $permitTypes = [
            'Izin Usaha Mikro Kecil' => 'Izin untuk usaha mikro dan kecil',
            'Izin Mendirikan Bangunan' => 'Izin untuk mendirikan bangunan baru',
            'Izin Gangguan (HO)' => 'Hinder Ordonantie untuk usaha yang berpotensi menimbulkan gangguan',
            'Izin Usaha Perdagangan' => 'Izin untuk kegiatan perdagangan',
            'Izin Tempat Usaha' => 'Izin untuk tempat menjalankan usaha',
            'Izin Lingkungan' => 'Izin terkait dampak lingkungan',
            'Izin Keramaian' => 'Izin untuk mengadakan acara keramaian',
        ];

        $name = fake()->randomElement(array_keys($permitTypes));
        
        return [
            'name' => $name,
            'description' => $permitTypes[$name],
            'is_active' => fake()->boolean(90), // 90% chance of being active
        ];
    }

    /**
     * Indicate that the permit type is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }
}