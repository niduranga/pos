<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\ProductService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProductController extends BaseController
{
    protected $productService;

    public function __construct(ProductService $productService)
    {
        $this->productService = $productService;
    }

    public function index(): JsonResponse
    {
        return $this->sendResponse($this->productService->getAllWithRelations(), 'Products retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:products',
            'category_id' => 'required|exists:categories,id',
            'unit_id' => 'required|exists:units,id',
            'cost' => 'required|numeric',
            'price' => 'required|numeric',
        ]);
        return $this->sendResponse($this->productService->create($request->all()), 'Product created.');
    }

    public function show(int $id): JsonResponse
    {
        $product = $this->productService->getById($id);
        return $product ? $this->sendResponse($product, 'Product found.') : $this->sendError('Product not found.');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'name' => 'string',
            'code' => 'string|unique:products,code,' . $id,
            'category_id' => 'exists:categories,id',
            'unit_id' => 'exists:units,id',
        ]);
        return $this->sendResponse($this->productService->update($id, $request->all()), 'Product updated.');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->sendResponse($this->productService->delete($id), 'Product deleted.');
    }
}
