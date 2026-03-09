<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\BrandService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class BrandController extends BaseController
{
    protected $brandService;

    public function __construct(BrandService $brandService)
    {
        $this->brandService = $brandService;
    }

    public function index(): JsonResponse
    {
        return $this->sendResponse($this->brandService->getAll(), 'Brands retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate(['name' => 'required|string', 'slug' => 'required|string|unique:brands']);
        return $this->sendResponse($this->brandService->create($request->all()), 'Brand created.');
    }

    public function show(int $id): JsonResponse
    {
        $brand = $this->brandService->getById($id);
        return $brand ? $this->sendResponse($brand, 'Brand found.') : $this->sendError('Brand not found.');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate(['name' => 'string', 'slug' => 'string|unique:brands,slug,' . $id]);
        return $this->sendResponse($this->brandService->update($id, $request->all()), 'Brand updated.');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->sendResponse($this->brandService->delete($id), 'Brand deleted.');
    }
}
