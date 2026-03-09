<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\CategoryService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CategoryController extends BaseController
{
    protected $categoryService;

    public function __construct(CategoryService $categoryService)
    {
        $this->categoryService = $categoryService;
    }

    public function index(): JsonResponse
    {
        $categories = $this->categoryService->getAll();
        return $this->sendResponse($categories, 'Categories retrieved successfully.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|unique:categories',
        ]);

        $category = $this->categoryService->create($request->all());
        return $this->sendResponse($category, 'Category created successfully.');
    }

    public function show(int $id): JsonResponse
    {
        $category = $this->categoryService->getById($id);
        if (!$category) {
            return $this->sendError('Category not found.');
        }
        return $this->sendResponse($category, 'Category retrieved successfully.');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'name' => 'string|max:255',
            'slug' => 'string|unique:categories,slug,' . $id,
        ]);

        $updated = $this->categoryService->update($id, $request->all());
        if (!$updated) {
            return $this->sendError('Category not found or update failed.');
        }
        return $this->sendResponse($updated, 'Category updated successfully.');
    }

    public function destroy(int $id): JsonResponse
    {
        $deleted = $this->categoryService->delete($id);
        if (!$deleted) {
            return $this->sendError('Category not found or deletion failed.');
        }
        return $this->sendResponse(null, 'Category deleted successfully.');
    }
}
