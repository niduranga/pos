<?php

namespace App\Repositories;

use App\Models\Sale;

class SaleRepository extends BaseRepository
{
    public function __construct(Sale $model)
    {
        parent::__construct($model);
    }

    public function getSalesWithItems()
    {
        return $this->model->with(['items.product', 'customer', 'user', 'warehouse'])->get();
    }
}
