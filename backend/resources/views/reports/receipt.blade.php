<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>POS Receipt - {{ $sale->invoice_no }}</title>
    <style>
        body { font-family: 'Courier', monospace; font-size: 12px; line-height: 1.2; margin: 0; padding: 10px; width: 80mm; }
        .center { text-align: center; }
        .bold { font-weight: bold; }
        .divider { border-top: 1px dashed #000; margin: 10px 0; }
        table { width: 100%; border-collapse: collapse; }
        th { text-align: left; }
        .right { text-align: right; }
        .footer { margin-top: 20px; font-size: 10px; }
    </style>
</head>
<body>
    <div className="center">
        <h2 className="bold" style="margin: 0;">{{ config('app.name', 'ANTI-GRAVITY POS') }}</h2>
        <p style="margin: 5px 0;">Planet Earth, Andromeda Sector</p>
        <p style="margin: 5px 0;">Tel: +1 (555) NEON-GLOW</p>
    </div>

    <div className="divider"></div>

    <p><strong>Invoice:</strong> {{ $sale->invoice_no }}</p>
    <p><strong>Date:</strong> {{ $sale->created_at->format('Y-m-d H:i') }}</p>
    <p><strong>Cashier:</strong> {{ $sale->user->name ?? 'Admin' }}</p>
    <p><strong>Customer:</strong> {{ $sale->customer->name ?? 'Walk-in' }}</p>

    <div className="divider"></div>

    <table>
        <thead>
            <tr>
                <th>Item</th>
                <th className="right">Qty</th>
                <th className="right">Price</th>
                <th className="right">Total</th>
            </tr>
        </thead>
        <tbody>
            @foreach($sale->items as $item)
            <tr>
                <td>{{ $item->product->name }}</td>
                <td className="right">{{ $item->quantity }}</td>
                <td className="right">{{ number_format($item->price, 2) }}</td>
                <td className="right">{{ number_format($item->subtotal, 2) }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <div className="divider"></div>

    <table>
        <tr>
            <td>Subtotal:</td>
            <td className="right">{{ number_format($sale->total_amount, 2) }}</td>
        </tr>
        @if($sale->tax_amount > 0)
        <tr>
            <td>Tax:</td>
            <td className="right">{{ number_format($sale->tax_amount, 2) }}</td>
        </tr>
        @endif
        <tr className="bold">
            <td>Grand Total:</td>
            <td className="right">{{ number_format($sale->grand_total, 2) }}</td>
        </tr>
        <tr>
            <td>Paid Amount:</td>
            <td className="right">{{ number_format($sale->paid_amount, 2) }}</td>
        </tr>
        <tr>
            <td>Balance:</td>
            <td className="right">{{ number_format($sale->balance_amount, 2) }}</td>
        </tr>
    </table>

    @if($sale->payment_method === 'hp')
    <div className="divider"></div>
    <div className="center bold">HIRE PURCHASE ACTIVE</div>
    <p>Down Payment: {{ number_format($sale->hirePurchase->down_payment, 2) }}</p>
    <p>Installments: {{ $sale->hirePurchase->total_installments }} x {{ number_format($sale->hirePurchase->installment_amount, 2) }}</p>
    @endif

    <div className="divider"></div>

    <div className="center footer">
        <p className="bold">THANK YOU FOR YOUR BUSINESS!</p>
        <p>ELEVATE YOUR BUSINESS WITH ANTI-GRAVITY</p>
    </div>
</body>
</html>
