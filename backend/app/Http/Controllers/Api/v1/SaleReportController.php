<?php

namespace App\Http\Controllers\Api\v1;

use App\Models\Sale;
use App\Models\HPSchedule;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Carbon\Carbon;
use Barryvdh\DomPDF\Facade\Pdf;

class SaleReportController extends BaseController
{
    /**
     * Sales & HP Arrears Report.
     */
    public function salesSummary(Request $request): JsonResponse
    {
        $startDate = $request->start_date ?? Carbon::now()->startOfMonth();
        $endDate = $request->end_date ?? Carbon::now();

        $sales = Sale::whereBetween('created_at', [$startDate, $endDate])->get();

        $stats = [
            'total_sales' => $sales->sum('grand_total'),
            'total_paid' => $sales->sum('paid_amount'),
            'total_balance' => $sales->sum('balance_amount'),
            'sales_count' => $sales->count(),
        ];

        return $this->sendResponse(['stats' => $stats, 'history' => $sales], 'Sales report generated.');
    }

    /**
     * HP Arrears Report.
     */
    public function hpArrears(): JsonResponse
    {
        $arrears = HPSchedule::where('due_date', '<', Carbon::now())
            ->where('status', '!=', 'paid')
            ->with(['hirePurchase.sale.customer'])
            ->get();

        return $this->sendResponse($arrears, 'HP arrears fetched.');
    }

    /**
     * Profit & Loss Report.
     */
    public function profitLoss(Request $request): JsonResponse
    {
        $sales = Sale::with('items.product')->get();
        $totalRevenue = $sales->sum('grand_total');
        $totalCost = 0;

        foreach ($sales as $sale) {
            foreach ($sale->items as $item) {
                // Approximate cost at time of sale (or current cost as fallback)
                $totalCost += ($item->product->cost ?? 0) * $item->quantity;
            }
        }

        $profit = $totalRevenue - $totalCost;

        return $this->sendResponse([
            'revenue' => $totalRevenue,
            'cost' => $totalCost,
            'profit' => $profit,
            'margin' => $totalRevenue > 0 ? ($profit / $totalRevenue) * 100 : 0
        ], 'Profit/Loss report.');
    }
}
