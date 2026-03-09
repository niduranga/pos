<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\WarehouseService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class WarehouseController extends BaseController
{
    protected $warehouseService;

    public function __construct(WarehouseService $warehouseService)
    {
        $this->warehouseService = $warehouseService;
    }

    public function index(): JsonResponse
    {
        return $this->sendResponse($this->warehouseService->getAll(), 'Warehouses retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate(['name' => 'required|string']);
        return $this->sendResponse($this->warehouseService->create($request->all()), 'Warehouse created.');
    }

    public function show(int $id): JsonResponse
    {
        $wh = $this->warehouseService->getById($id);
        return $wh ? $this->sendResponse($wh, 'Warehouse found.') : $this->sendError('Warehouse not found.');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate(['name' => 'string']);
        return $this->sendResponse($this->warehouseService->update($id, $request->all()), 'Warehouse updated.');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->sendResponse($this->warehouseService->delete($id), 'Warehouse deleted.');
    }
}
