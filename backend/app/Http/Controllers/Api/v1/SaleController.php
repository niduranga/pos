<?php

namespace App\Http\Controllers\Api\v1;

use App\Services\SaleService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Barryvdh\DomPDF\Facade\Pdf;

class SaleController extends BaseController
{
    protected $saleService;

    public function __construct(SaleService $saleService)
    {
        $this->saleService = $saleService;
    }

    public function index(): JsonResponse
    {
        return $this->sendResponse($this->saleService->getAll(), 'Sales retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'warehouse_id' => 'required|exists:warehouses,id',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|numeric|min:0.01',
            'total_amount' => 'required|numeric',
        ]);

        $sale = $this->saleService->processSale($request->all());
        return $this->sendResponse($sale, 'Sale processed successfully.');
    }

    public function show(int $id): JsonResponse
    {
        $sale = $this->saleService->getById($id);
        return $sale ? $this->sendResponse($sale->load(['items.product', 'customer', 'warehouse', 'hirePurchase.schedules']), 'Sale found.') : $this->sendError('Sale not found.');
    }

    public function printReceipt(int $id)
    {
        $sale = $this->saleService->getById($id);
        if (!$sale) return response()->json(['message' => 'Sale not found'], 404);

        $sale->load(['items.product', 'customer', 'user', 'hirePurchase']);
        
        $pdf = Pdf::loadView('reports.receipt', ['sale' => $sale])
                  ->setPaper([0, 0, 226, 800], 'portrait'); // custom size for thermal

        return $pdf->stream("receipt-{$sale->invoice_no}.pdf");
    }
}
