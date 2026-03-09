<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Unit;
use App\Models\Product;
use App\Models\Warehouse;

class InventorySeeder extends Seeder
{
    public function run(): void
    {
        // 1. Categories
        $cats = [
            ['name' => 'Smartphones', 'slug' => 'smartphones', 'description' => 'Modern mobile devices.'],
            ['name' => 'Laptops', 'slug' => 'laptops', 'description' => 'High-performance computers.'],
            ['name' => 'Accessories', 'slug' => 'accessories', 'description' => 'Essential gadgets.'],
        ];
        foreach($cats as $cat) Category::create($cat);

        // 2. Brands
        $brands = [
            ['name' => 'Nebula Tech', 'slug' => 'nebula-tech'],
            ['name' => 'Cosmic Grains', 'slug' => 'cosmic-grains'],
            ['name' => 'Infinity Audio', 'slug' => 'infinity-audio'],
        ];
        foreach($brands as $brand) Brand::create($brand);

        // 3. Units
        $units = [
            ['name' => 'Pieces', 'short_name' => 'pcs'],
            ['name' => 'Kilograms', 'short_name' => 'kg'],
            ['name' => 'Liters', 'short_name' => 'ltr'],
        ];
        foreach($units as $unit) Unit::create($unit);

        // 4. Warehouses
        Warehouse::create(['name' => 'Main Galaxy Station', 'address' => 'Andromeda Sector 42']);

        // 5. Products
        Product::create([
            'name' => 'Nova S25 Ultra',
            'code' => 'PH-001',
            'category_id' => 1,
            'unit_id' => 1,
            'brand_id' => 1,
            'cost' => 850.00,
            'price' => 1200.00,
            'quantity' => 50,
        ]);
        Product::create([
            'name' => 'Stellar Pro 10',
            'code' => 'LP-001',
            'category_id' => 2,
            'unit_id' => 1,
            'brand_id' => 2,
            'cost' => 1200.00,
            'price' => 1800.00,
            'quantity' => 25,
        ]);
    }
}
