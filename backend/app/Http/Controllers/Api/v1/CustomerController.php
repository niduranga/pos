<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\CustomerService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CustomerController extends BaseController
{
    protected $customerService;

    public function __construct(CustomerService $customerService)
    {
        $this->customerService = $customerService;
    }

    public function index(): JsonResponse
    {
        return $this->sendResponse($this->customerService->getAll(), 'Customers retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate(['name' => 'required|string', 'phone' => 'required|unique:customers']);
        return $this->sendResponse($this->customerService->create($request->all()), 'Customer created.');
    }

    public function show(int $id): JsonResponse
    {
        $customer = $this->customerService->getById($id);
        return $customer ? $this->sendResponse($customer, 'Customer found.') : $this->sendError('Customer not found.');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate(['name' => 'string', 'phone' => 'string|unique:customers,phone,' . $id]);
        return $this->sendResponse($this->customerService->update($id, $request->all()), 'Customer updated.');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->sendResponse($this->customerService->delete($id), 'Customer deleted.');
    }
}
