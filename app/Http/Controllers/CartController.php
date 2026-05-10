<?php

namespace App\Http\Controllers;

use App\Models\Card;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cartItems = CartItem::where('user_id', Auth::id())
            ->with(['card.user'])
            ->latest()
            ->get();

        return Inertia::render('cart', [
            'cartItems' => $cartItems
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'card_id' => 'required|exists:cards,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $card = Card::findOrFail($request->card_id);

        if ($card->stock < $request->quantity) {
            return back()->with('error', 'Stok tidak mencukupi');
        }

        $cartItem = CartItem::where('user_id', Auth::id())
            ->where('card_id', $card->id)
            ->first();

        if ($cartItem) {
            $newQuantity = $cartItem->quantity + $request->quantity;
            if ($card->stock < $newQuantity) {
                return back()->with('error', 'Stok tidak mencukupi untuk penambahan ini');
            }
            $cartItem->update(['quantity' => $newQuantity]);
        } else {
            CartItem::create([
                'user_id' => Auth::id(),
                'card_id' => $card->id,
                'quantity' => $request->quantity,
            ]);
        }

        return redirect()->route('cart.index')->with('success', 'Berhasil ditambahkan ke keranjang');
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $cartItem = CartItem::where('user_id', Auth::id())->findOrFail($id);
        $card = $cartItem->card;

        if ($card->stock < $request->quantity) {
            return back()->with('error', 'Stok tidak mencukupi');
        }

        $cartItem->update(['quantity' => $request->quantity]);

        return back()->with('success', 'Kuantitas diperbarui');
    }

    public function destroy($id)
    {
        $cartItem = CartItem::where('user_id', Auth::id())->findOrFail($id);
        $cartItem->delete();

        return back()->with('success', 'Barang dihapus dari keranjang');
    }

    public function checkout()
    {
        $user = Auth::user();
        if (!$user->address) {
            return back()->with('error', 'Silakan isi alamat pengiriman Anda di Pengaturan Profil sebelum checkout.');
        }

        $cartItems = CartItem::where('user_id', $user->id)
            ->with('card')
            ->get();

        if ($cartItems->isEmpty()) {
            return back()->with('error', 'Keranjang Anda kosong');
        }

        DB::beginTransaction();
        try {
            $totalPrice = 0;
            $items = [];
            foreach ($cartItems as $item) {
                if ($item->card->stock < $item->quantity) {
                    throw new \Exception('Stok kartu ' . $item->card->name . ' tidak mencukupi.');
                }
                $itemPrice = (int)$item->card->price;
                $totalPrice += ($itemPrice * $item->quantity);
                
                $items[] = [
                    'id' => $item->card_id,
                    'price' => $itemPrice,
                    'quantity' => $item->quantity,
                    'name' => substr($item->card->name, 0, 50),
                ];
            }

            $order = Order::create([
                'user_id' => $user->id,
                'total_price' => $totalPrice,
                'status' => 'pending',
                'shipping_address' => $user->address,
            ]);

            foreach ($cartItems as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'card_id' => $item->card_id,
                    'seller_id' => $item->card->user_id,
                    'price' => $item->card->price,
                    'quantity' => $item->quantity,
                ]);

                // Kurangi stok
                $item->card->decrement('stock', $item->quantity);
            }

            // Midtrans Logic
            \Midtrans\Config::$serverKey = config('services.midtrans.server_key');
            \Midtrans\Config::$isProduction = config('services.midtrans.is_production');
            \Midtrans\Config::$isSanitized = config('services.midtrans.is_sanitized');
            \Midtrans\Config::$is3ds = config('services.midtrans.is_3ds');

            $params = [
                'transaction_details' => [
                    'order_id' => 'TRX-' . $order->id . '-' . time(),
                    'gross_amount' => (int)$totalPrice,
                ],
                'customer_details' => [
                    'first_name' => $user->name,
                    'email' => $user->email,
                ],
                'item_details' => $items,
            ];

            $snapToken = \Midtrans\Snap::getSnapToken($params);
            $order->update(['snap_token' => $snapToken]);

            // Bersihkan keranjang
            CartItem::where('user_id', $user->id)->delete();

            DB::commit();

            return back()->with([
                'success' => 'Pesanan berhasil dibuat!',
                'snapToken' => $snapToken,
                'orderId' => $order->id
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Checkout failed: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString(),
                'user_id' => $user->id,
            ]);
            return back()->with('error', $e->getMessage());
        }
    }
}
