<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\v1\CategoryController;
use App\Http\Controllers\Api\v1\BrandController;
use App\Http\Controllers\Api\v1\UnitController;
use App\Http\Controllers\Api\v1\WarehouseController;
use App\Http\Controllers\Api\v1\ProductController;
use App\Http\Controllers\Api\v1\AuthController;
use App\Http\Controllers\Api\v1\CustomerController;
use App\Http\Controllers\Api\v1\SupplierController;
use App\Http\Controllers\Api\v1\SaleController;
use App\Http\Controllers\Api\v1\SettingController;
use App\Http\Controllers\Api\v1\SaleReportController;
use App\Http\Controllers\Api\v1\UserController;

Route::prefix('v1')->group(function () {
    // Auth Public
    Route::post('/login', [AuthController::class, 'login']);

    // Protected Routes
    Route::middleware('auth:sanctum')->group(function () {
        // Auth
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/profile', [AuthController::class, 'profile']);
        Route::put('/profile', [AuthController::class, 'updateProfile']);

        // Inventory
        Route::apiResource('categories', CategoryController::class);
        Route::apiResource('brands', BrandController::class);
        Route::apiResource('units', UnitController::class);
        Route::apiResource('warehouses', WarehouseController::class);
        Route::apiResource('products', ProductController::class);

        // CRM
        Route::apiResource('customers', CustomerController::class);
        Route::apiResource('suppliers', SupplierController::class);
        Route::apiResource('users', UserController::class);

        // Sales & POS
        Route::apiResource('sales', SaleController::class);
        Route::get('sales/{id}/print', [SaleController::class, 'printReceipt']);
        
        // Settings
        Route::get('/settings', [SettingController::class, 'index']);
        Route::post('/settings', [SettingController::class, 'update']);
        
        // Reports
        Route::get('/reports/sales', [SaleReportController::class, 'salesSummary']);
        Route::get('/reports/hp-arrears', [SaleReportController::class, 'hpArrears']);
        Route::get('/reports/profit-loss', [SaleReportController::class, 'profitLoss']);
    });
});
