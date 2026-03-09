<?php

namespace App\Http\Controllers\Api\v1;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class SettingController extends BaseController
{
    public function index(): JsonResponse
    {
        return $this->sendResponse(Setting::all(), 'Settings retrieved.');
    }

    public function update(Request $request): JsonResponse
    {
        $settings = $request->all();
        foreach ($settings as $key => $value) {
            Setting::updateOrCreate(['key' => $key], ['value' => $value]);
        }
        return $this->sendResponse(Setting::all(), 'Settings updated.');
    }
}
