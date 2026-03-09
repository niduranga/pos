<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\SupplierService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class SupplierController extends BaseController
{
    protected $supplierService;

    public function __construct(SupplierService $supplierService)
    {
        $this->supplierService = $supplierService;
    }

    public function index(): JsonResponse
    {
        return $this->sendResponse($this->supplierService->getAll(), 'Suppliers retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate(['name' => 'required|string', 'phone' => 'required|unique:suppliers']);
        return $this->sendResponse($this->supplierService->create($request->all()), 'Supplier created.');
    }

    public function show(int $id): JsonResponse
    {
        $supplier = $this->supplierService->getById($id);
        return $supplier ? $this->sendResponse($supplier, 'Supplier found.') : $this->sendError('Supplier not found.');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate(['name' => 'string', 'phone' => 'string|unique:suppliers,phone,' . $id]);
        return $this->sendResponse($this->supplierService->update($id, $request->all()), 'Supplier updated.');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->sendResponse($this->supplierService->delete($id), 'Supplier deleted.');
    }
}
