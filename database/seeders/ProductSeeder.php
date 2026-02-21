<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::create([
            'name' => 'Lux Soap',
            'barcode' => '1001',
            'selling_price' => 150.00,
            'stock_quantity' => 50
        ]);
    }
}
