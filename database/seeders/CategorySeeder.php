<?php

namespace Database\Seeders;

use App\Models\TaskCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        TaskCategory::create([
            'name' => 'UI/UX Design'
        ]);

        TaskCategory::create([
            'name' => 'Web Development'
        ]);

        TaskCategory::create([
            'name' => 'Graphic Design'
        ]);

        TaskCategory::create([
            'name' => 'Content Writing'
        ]);
    }
}
