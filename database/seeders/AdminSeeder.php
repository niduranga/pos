<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Super Admin',
            'email' => 'admin@pos.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
            'permissions' => [
                'manage_products_create',
                'manage_products_read',
                'manage_products_edit',
                'manage_products_delete',
                'manage_pos_screen',
                'manage_roles'
            ]
        ]);

        User::create([
            'name' => 'Saman Kumara',
            'email' => 'manager@pos.com',
            'password' => bcrypt('manager123'),
            'role' => 'product_manager',
            'permissions' => [
                'manage_products_read',
                'manage_products_edit',
                'manage_pos_screen'
            ]
        ]);
    }
}
