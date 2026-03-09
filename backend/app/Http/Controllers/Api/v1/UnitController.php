<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\UnitService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class UnitController extends BaseController
{
    protected $unitService;

    public function __construct(UnitService $unitService)
    {
        $this->unitService = $unitService;
    }

    public function index(): JsonResponse
    {
        return $this->sendResponse($this->unitService->getAll(), 'Units retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate(['name' => 'required|string', 'short_name' => 'required|string']);
        return $this->sendResponse($this->unitService->create($request->all()), 'Unit created.');
    }

    public function show(int $id): JsonResponse
    {
        $unit = $this->unitService->getById($id);
        return $unit ? $this->sendResponse($unit, 'Unit found.') : $this->sendError('Unit not found.');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate(['name' => 'string', 'short_name' => 'string']);
        return $this->sendResponse($this->unitService->update($id, $request->all()), 'Unit updated.');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->sendResponse($this->unitService->delete($id), 'Unit deleted.');
    }
}
