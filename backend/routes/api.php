<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/dashboard/{role}', function (
    Request $request,
    string $role
) {
    $user = $request->user();

    if ($user->role !== $role) {
        return response()->json([
            'message' => 'You do not have permission to access this dashboard.',
        ], 403);
    }

    if ($user->status !== 'active') {
        return response()->json([
            'message' => 'Your account is not active or is awaiting approval.',
        ], 403);
    }

    return response()->json([
        'user' => $user,
    ]);

})->middleware('auth:sanctum')
  ->whereIn('role', [
      'customer',
      'operator',
      'driver',
      'admin',
  ]);