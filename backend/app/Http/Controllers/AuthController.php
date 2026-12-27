<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([

            'name' => 'required|string|max:255',

            'email' => 'required|email|max:255|unique:users,email',

            'password' => [
                'required',
                'confirmed',
                Password::min(8)
                    ->mixedCase()
                    ->numbers()
                    ->symbols(),
            ],

            'role' => 'required|in:customer,operator',

            'company_name' => [
                'exclude_unless:role,operator',
                'required',
                'string',
                'max:255',
            ],

            'pan_number' => [
                'exclude_unless:role,operator',
                'required',
                'digits:9',
                'unique:operator_profiles,pan_number',
            ],

            'company_address' => [
                'exclude_unless:role,operator',
                'required',
                'string',
                'max:255',
            ],

            'contact_number' => [
                'exclude_unless:role,operator',
                'required',
                'regex:/^\+?[0-9]{7,15}$/',
            ],

            'pan_certificate' => [
                'exclude_unless:role,operator',
                'required',
                'file',
                'mimes:pdf,jpg,jpeg,png',
                'max:2048',
            ],

        ]);

        $documentPath = null;

        try {

            if ($validated['role'] === 'operator') {
                $documentPath = $request
                    ->file('pan_certificate')
                    ->store('operator-documents', 'local');

                if (!$documentPath) {
                    throw new \RuntimeException(
                        'Unable to store PAN certificate.'
                    );
                }
            }

            $user = DB::transaction(function () use (
                $validated,
                $documentPath
            ) {

                $user = new User();

                $user->name = $validated['name'];
                $user->email = $validated['email'];
                $user->password = Hash::make($validated['password']);
                $user->role = $validated['role'];

                $user->status = $validated['role'] === 'operator'
                    ? 'pending'
                    : 'active';

                $user->save();

                if ($user->role === 'operator') {

                    DB::table('operator_profiles')->insert([

                        'user_id' => $user->id,

                        'company_name' => $validated['company_name'],

                        'pan_number' => $validated['pan_number'],

                        'company_address' => $validated['company_address'],

                        'contact_number' => $validated['contact_number'],

                        'pan_certificate' => $documentPath,

                        'created_at' => now(),
                        'updated_at' => now(),

                    ]);
                }

                return $user;

            });

        } catch (\Throwable $exception) {

            if ($documentPath) {
                Storage::disk('local')->delete($documentPath);
            }

            throw $exception;
        }

        return response()->json([

            'message' => $user->role === 'operator'
                ? 'Registration successful. Awaiting administrator approval.'
                : 'Registration successful.',

            'user' => $user,

        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
            'remember' => 'sometimes|boolean',
        ]);

        $credentials = $request->only('email', 'password');

        if (!Auth::guard('web')->attempt(
            $credentials,
            $request->boolean('remember')
        )) {
            return response()->json([
                'message' => 'Invalid email or password.',
            ], 401);
        }

        $user = Auth::guard('web')->user();

        if ($user->status === 'suspended') {

            Auth::guard('web')->logout();

            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return response()->json([
                'message' => 'Your account is suspended.',
            ], 403);
        }

        $request->session()->regenerate();

        return response()->json([
            'message' => 'Login successful.',
            'user' => $user,
        ]);
    }

    public function logout(Request $request)
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logout successful.',
        ]);
    }
}