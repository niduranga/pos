<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class HirePurchase extends Model
{
    use HasFactory;

    protected $fillable = [
        'sale_id', 'down_payment', 'interest_rate', 
        'total_installments', 'installment_amount', 'total_hp_amount', 'status'
    ];

    public function sale(): BelongsTo
    {
        return $this->belongsTo(Sale::class);
    }

    public function schedules(): HasMany
    {
        return $this->hasMany(HPSchedule::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(HPPayment::class);
    }
}
