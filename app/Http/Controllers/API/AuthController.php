<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (Auth::attempt($credentials)) {
            $user = Auth::user();

            // Sanctum Token එකක් හදමු
            $token = $user->createToken('pos-token')->plainTextToken;

            return response()->json([
                'status' => 'success',
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                ],
                'permissions' => $user->permissions, // මේක දැන් Model එකෙන් Array එකක් විදියට එනවා
                'token' => $token
            ], 200);
        }

        return response()->json(['message' => 'Invalid Credentials'], 401);
    }
}
