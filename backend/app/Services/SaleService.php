<?php

namespace App\Services;

use App\Repositories\SaleRepository;
use App\Models\SaleItem;
use App\Models\Product;
use App\Models\HirePurchase;
use App\Models\HPSchedule;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class SaleService extends BaseService
{
    public function __construct(SaleRepository $repository)
    {
        parent::__construct($repository);
    }

    /**
     * Complete a POS Transaction.
     */
    public function processSale(array $data)
    {
        return DB::transaction(function () use ($data) {
            // 1. Create Sale Header
            $sale = $this->repository->create([
                'user_id' => auth()->id() ?? 1, // Fallback for demo
                'customer_id' => $data['customer_id'] ?? null,
                'warehouse_id' => $data['warehouse_id'],
                'invoice_no' => $this->generateInvoiceNo(),
                'total_amount' => $data['total_amount'],
                'tax_amount' => $data['tax_amount'] ?? 0,
                'discount_amount' => $data['discount_amount'] ?? 0,
                'grand_total' => $data['grand_total'],
                'paid_amount' => $data['paid_amount'] ?? 0,
                'balance_amount' => $data['grand_total'] - ($data['paid_amount'] ?? 0),
                'payment_method' => $data['payment_method'],
                'payment_status' => $this->getPaymentStatus($data),
                'status' => 'completed',
                'note' => $data['note'] ?? null,
            ]);

            // 2. Create Sale Items & Reduce Stock
            foreach ($data['items'] as $item) {
                SaleItem::create([
                    'sale_id' => $sale->id,
                    'product_id' => $item['product_id'],
                    'price' => $item['price'],
                    'quantity' => $item['quantity'],
                    'subtotal' => $item['price'] * $item['quantity'],
                ]);

                // Stock Management
                $product = Product::find($item['product_id']);
                if ($product) {
                    $product->decrement('quantity', $item['quantity']);
                }
            }

            // 3. Handle Hire Purchase (HP)
            if ($data['payment_method'] === 'hp') {
                $this->setupHirePurchase($sale, $data['hp_data']);
            }

            return $sale->load(['items.product', 'customer', 'hirePurchase.schedules']);
        });
    }

    protected function generateInvoiceNo()
    {
        $lastSale = \App\Models\Sale::latest()->first();
        $number = $lastSale ? ((int)substr($lastSale->invoice_no, 4) + 1) : 1;
        return 'INV-' . str_pad($number, 6, '0', STR_PAD_LEFT);
    }

    protected function getPaymentStatus($data)
    {
        if (($data['paid_amount'] ?? 0) >= $data['grand_total']) return 'paid';
        if (($data['paid_amount'] ?? 0) > 0) return 'partial';
        return 'pending';
    }

    protected function setupHirePurchase($sale, $hpData)
    {
        $hp = HirePurchase::create([
            'sale_id' => $sale->id,
            'down_payment' => $hpData['down_payment'],
            'interest_rate' => $hpData['interest_rate'] ?? 0,
            'total_installments' => $hpData['total_installments'],
            'installment_amount' => $hpData['installment_amount'],
            'total_hp_amount' => $hpData['total_hp_amount'],
            'status' => 'active',
        ]);

        // Generate Schedules
        $dueDate = Carbon::now()->addMonth();
        for ($i = 1; $i <= $hpData['total_installments']; $i++) {
            HPSchedule::create([
                'hire_purchase_id' => $hp->id,
                'due_date' => $dueDate->toDateString(),
                'amount' => $hpData['installment_amount'],
                'status' => 'pending',
            ]);
            $dueDate->addMonth();
        }
    }
}
