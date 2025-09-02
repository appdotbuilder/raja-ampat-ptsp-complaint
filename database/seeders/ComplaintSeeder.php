<?php

namespace Database\Seeders;

use App\Models\Complaint;
use App\Models\ComplaintComment;
use App\Models\ComplaintStatusHistory;
use App\Models\PermitType;
use App\Models\User;
use Illuminate\Database\Seeder;

class ComplaintSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create permit types
        $permitTypes = [
            ['name' => 'Izin Usaha Mikro Kecil', 'description' => 'Izin untuk usaha mikro dan kecil'],
            ['name' => 'Izin Mendirikan Bangunan', 'description' => 'Izin untuk mendirikan bangunan baru'],
            ['name' => 'Izin Gangguan (HO)', 'description' => 'Hinder Ordonantie untuk usaha yang berpotensi menimbulkan gangguan'],
            ['name' => 'Izin Usaha Perdagangan', 'description' => 'Izin untuk kegiatan perdagangan'],
            ['name' => 'Izin Tempat Usaha', 'description' => 'Izin untuk tempat menjalankan usaha'],
            ['name' => 'Izin Lingkungan', 'description' => 'Izin terkait dampak lingkungan'],
            ['name' => 'Izin Keramaian', 'description' => 'Izin untuk mengadakan acara keramaian'],
        ];

        foreach ($permitTypes as $type) {
            PermitType::firstOrCreate(['name' => $type['name']], $type);
        }

        // Create users with specific roles
        $admin = User::factory()->admin()->create([
            'name' => 'Admin PTSP',
            'email' => 'admin@ptsp.go.id',
        ]);

        $petugas1 = User::factory()->petugas()->create([
            'name' => 'Budi Santoso',
            'email' => 'petugas1@ptsp.go.id',
        ]);

        $petugas2 = User::factory()->petugas()->create([
            'name' => 'Sari Dewi',
            'email' => 'petugas2@ptsp.go.id',
        ]);

        // Create regular users
        $users = User::factory(5)->user()->create();

        // Create complaints with various statuses
        $complaints = collect();

        // Submitted complaints
        $complaints = $complaints->concat(
            Complaint::factory(3)->submitted()->create([
                'user_id' => $users->random()->id,
            ])
        );

        // In process complaints
        $complaints = $complaints->concat(
            Complaint::factory(4)->inProcess()->create([
                'user_id' => $users->random()->id,
                'assigned_to' => fake()->randomElement([$petugas1->id, $petugas2->id]),
            ])
        );

        // Completed complaints
        $complaints = $complaints->concat(
            Complaint::factory(3)->completed()->create([
                'user_id' => $users->random()->id,
                'assigned_to' => fake()->randomElement([$petugas1->id, $petugas2->id]),
            ])
        );

        // Rejected complaints
        $complaints = $complaints->concat(
            Complaint::factory(2)->rejected()->create([
                'user_id' => $users->random()->id,
                'assigned_to' => fake()->randomElement([$petugas1->id, $petugas2->id]),
            ])
        );

        // Create status histories for each complaint
        foreach ($complaints as $complaint) {
            // Initial submission
            ComplaintStatusHistory::create([
                'complaint_id' => $complaint->id,
                'changed_by' => $complaint->user_id,
                'old_status' => '',
                'new_status' => 'submitted',
                'notes' => 'Complaint submitted by user',
            ]);

            // Add more status changes for non-submitted complaints
            if ($complaint->status !== 'submitted') {
                if ($complaint->assigned_to) {
                    ComplaintStatusHistory::create([
                        'complaint_id' => $complaint->id,
                        'changed_by' => $complaint->assigned_to,
                        'old_status' => 'submitted',
                        'new_status' => 'in_process',
                        'notes' => 'Complaint assigned and processing started',
                    ]);
                }

                if (in_array($complaint->status, ['completed', 'rejected'])) {
                    ComplaintStatusHistory::create([
                        'complaint_id' => $complaint->id,
                        'changed_by' => $complaint->assigned_to,
                        'old_status' => 'in_process',
                        'new_status' => $complaint->status,
                        'notes' => $complaint->status === 'completed' ? 'Issue resolved successfully' : 'Complaint rejected due to insufficient information',
                    ]);
                }
            }
        }

        // Create comments for some complaints
        foreach ($complaints->random(8) as $complaint) {
            // User comment
            ComplaintComment::create([
                'complaint_id' => $complaint->id,
                'user_id' => $complaint->user_id,
                'comment' => fake()->sentence(12),
                'is_internal' => false,
            ]);

            // Staff internal note (if assigned)
            if ($complaint->assigned_to) {
                ComplaintComment::create([
                    'complaint_id' => $complaint->id,
                    'user_id' => $complaint->assigned_to,
                    'comment' => fake()->sentence(8),
                    'is_internal' => true,
                ]);
            }

            // Staff public response
            if ($complaint->assigned_to && fake()->boolean(70)) {
                ComplaintComment::create([
                    'complaint_id' => $complaint->id,
                    'user_id' => $complaint->assigned_to,
                    'comment' => fake()->sentence(10),
                    'is_internal' => false,
                ]);
            }
        }
    }
}