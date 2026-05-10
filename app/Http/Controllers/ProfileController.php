<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function settings()
    {
        return Inertia::render('addresssettings', [
            'user' => Auth::user(),
            'google_maps_api_key' => config('services.google.maps_api_key'),
        ]);
    }

    public function updateAddress(Request $request)
    {
        $request->validate([
            'address' => 'required|string|max:1000',
            'city' => 'required|string|max:255',
            'state' => 'required|string|max:255',
            'zip' => 'required|string|max:20',
            'country' => 'required|string|max:255',
        ]);

        $user = Auth::user();
        $user->update([
            'address' => $request->address,
            'city' => $request->city,
            'state' => $request->state,
            'zip' => $request->zip,
            'country' => $request->country,
        ]);

        return back()->with('success', 'Alamat pengiriman berhasil diperbarui!');
    }
}
