<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome')->name('home');

use App\Http\Controllers\CardController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\ProfileController;

// Global Auth Routes
Route::middleware(['auth'])->group(function () {
    Route::get('/account/address', [ProfileController::class, 'settings'])->name('account.address');
    Route::put('/account/address', [ProfileController::class, 'updateAddress'])->name('account.address.update');
});

// Shared Routes (Accessed by both Admin and Buyer)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        if (auth()->user()->is_admin) {
            return \Inertia\Inertia::location(route('admin.dashboard'));
        }
        return \Inertia\Inertia::location(route('buyer.dashboard'));
    })->name('dashboard');

    Route::get('/orders', [OrderController::class, 'index'])->name('orders');
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
    Route::get('/analytics', [OrderController::class, 'analytics'])->name('analytics');

    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
    Route::put('/cart/{id}', [CartController::class, 'update'])->name('cart.update');
    Route::delete('/cart/{id}', [CartController::class, 'destroy'])->name('cart.destroy');
    Route::post('/cart/checkout', [CartController::class, 'checkout'])->name('cart.checkout');
});

Route::post('/payments/notification', [App\Http\Controllers\PaymentController::class, 'notification'])->name('payments.notification');

// Admin / Seller Routes (Strictly for Admins)
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [CardController::class, 'dashboardIndex'])->name('dashboard');
    Route::get('/inventory', [CardController::class, 'inventoryIndex'])->name('inventory');
    Route::get('/orders', [OrderController::class, 'adminIndex'])->name('orders');
    Route::post('/cards', [CardController::class, 'store'])->name('cards.store');
    Route::post('/cards/{id}', [CardController::class, 'update'])->name('cards.update');
    Route::delete('/cards/{id}', [CardController::class, 'destroy'])->name('cards.destroy');
    Route::put('/orders/{id}/status', [OrderController::class, 'updateStatus'])->name('orders.updateStatus');
});

// Buyer / Collector Routes
Route::prefix('buyer')->name('buyer.')->group(function () {
    Route::get('/dashboard', [CardController::class, 'buyerDashboardIndex'])->name('dashboard');
    Route::get('/marketplace', [CardController::class, 'marketIndex'])->name('marketplace');
    Route::get('/product/{id}', [CardController::class, 'show'])->name('product');
    
    Route::middleware(['auth'])->group(function () {
        Route::get('/settings', [ProfileController::class, 'settings'])->name('settings');
        Route::put('/settings/address', [ProfileController::class, 'updateAddress'])->name('settings.address.update');
    });
});

require __DIR__.'/settings.php';
