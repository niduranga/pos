<?php

namespace App\Http\Controllers\Api\v1;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserController extends BaseController
{
    public function index(): JsonResponse
    {
        return $this->sendResponse(User::with('roles')->get(), 'Users retrieved.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:8',
            'role' => 'required|exists:roles,name'
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $user->assignRole($request->role);

        return $this->sendResponse($user->load('roles'), 'User created.');
    }

    public function destroy(int $id): JsonResponse
    {
        $user = User::find($id);
        if (!$user) return $this->sendError('User not found.');
        if ($user->id === auth()->id()) return $this->sendError('Cannot delete yourself.');

        $user->delete();
        return $this->sendResponse([], 'User deleted.');
    }
}
