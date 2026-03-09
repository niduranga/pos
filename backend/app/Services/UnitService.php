<?php

namespace App\Services;

use App\Repositories\UnitRepository;

class UnitService extends BaseService
{
    public function __construct(UnitRepository $repository)
    {
        parent::__construct($repository);
    }
}
