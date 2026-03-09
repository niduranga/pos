<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HPPayment extends Model
{
    use HasFactory;

    protected $fillable = ['hire_purchase_id', 'h_p_schedule_id', 'amount', 'payment_date', 'payment_method', 'note'];

    public function hirePurchase(): BelongsTo
    {
        return $this->belongsTo(HirePurchase::class);
    }

    public function schedule(): BelongsTo
    {
        return $this->belongsTo(HPSchedule::class, 'h_p_schedule_id');
    }
}
