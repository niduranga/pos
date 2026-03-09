<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HPSchedule extends Model
{
    use HasFactory;

    protected $fillable = ['hire_purchase_id', 'due_date', 'amount', 'paid_amount', 'status'];

    public function hirePurchase(): BelongsTo
    {
        return $this->belongsTo(HirePurchase::class);
    }
}
