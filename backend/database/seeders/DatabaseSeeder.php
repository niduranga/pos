<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Roles
        $adminRole = Role::findOrCreate('admin');
        $cashierRole = Role::findOrCreate('cashier');
        $stockRole = Role::findOrCreate('stock_manager');

        // 2. Default Admin Account
        $admin = User::firstOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name' => 'Anti-Gravity Admin',
                'password' => Hash::make('12345678'),
            ]
        );
        $admin->assignRole($adminRole);

        // 3. Initial Inventory
        $this->call(InventorySeeder::class);
    }
}
