<?php

namespace App\Http\Controllers;

use App\Models\Card;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        if ($user->is_admin) {
            // Admin: view ALL orders
            $orders = Order::with(['items.card', 'user'])
                ->latest()
                ->get();

            $stats = [
                'pending' => Order::where('status', 'pending')->count(),
                'processing' => Order::where('status', 'processing')->count(),
                'shipped' => Order::where('status', 'shipped')->count(),
                'completed' => Order::where('status', 'completed')->count(),
            ];
        } else {
            // Buyer: view their own purchases
            $orders = Order::where('user_id', $user->id)
                ->with(['items.card', 'items.seller'])
                ->latest()
                ->get();
                
            $stats = [
                'pending' => Order::where('user_id', $user->id)->where('status', 'pending')->count(),
                'processing' => Order::where('user_id', $user->id)->where('status', 'processing')->count(),
                'shipped' => Order::where('user_id', $user->id)->where('status', 'shipped')->count(),
                'completed' => Order::where('user_id', $user->id)->where('status', 'completed')->count(),
            ];
        }

        return Inertia::render('orders', [
            'orders' => $orders,
            'stats' => $stats
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,shipped,completed,cancelled',
            'tracking_notes' => 'nullable|string|max:500'
        ]);

        $user = Auth::user();
        $order = Order::findOrFail($id);

        if (!$user->is_admin) {
            abort(403, 'Unauthorized action.');
        }

        $order->update([
            'status' => $request->status,
            'tracking_notes' => $request->tracking_notes
        ]);

        return back()->with('success', 'Status pesanan diperbarui');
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

        DB::beginTransaction();
        try {
            $order = Order::create([
                'user_id' => Auth::id(),
                'total_price' => $card->price * $request->quantity,
                'status' => 'pending',
            ]);

            OrderItem::create([
                'order_id' => $order->id,
                'card_id' => $card->id,
                'seller_id' => $card->user_id,
                'price' => $card->price,
                'quantity' => $request->quantity,
            ]);

            $card->decrement('stock', $request->quantity);

            DB::commit();

            return redirect()->route('orders')->with('success', 'Pesanan berhasil dibuat');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan saat memproses pesanan.');
        }
    }

    public function analytics()
    {
        $user = Auth::user();
        
        if (!$user->is_admin) {
            // Buyers see market-wide simplified stats or their own spending
            $totalSpending = Order::where('user_id', $user->id)->where('status', 'completed')->sum('total_price');
            $activeOrders = Order::where('user_id', $user->id)->whereIn('status', ['pending', 'processing', 'shipped'])->count();
            
            return Inertia::render('analytics', [
                'stats' => [
                    'main_metric' => ['name' => 'Total Pengeluaran', 'value' => 'Rp ' . number_format($totalSpending, 0, ',', '.'), 'change' => 'Lifetime', 'icon' => 'payments', 'color' => 'text-green-400'],
                    'secondary_metric' => ['name' => 'Pesanan Aktif', 'value' => $activeOrders . ' Transaksi', 'change' => 'On-going', 'icon' => 'shopping_cart', 'color' => 'text-[#00e5ff]'],
                    'sentiment' => ['name' => 'Status Kolektor', 'value' => 'ELITE', 'change' => 'Verified Buyer', 'icon' => 'verified', 'color' => 'text-amber-400']
                ]
            ]);
        }

        // Sellers see their sales analytics
        $totalRevenue = OrderItem::where('seller_id', $user->id)
            ->whereHas('order', fn($q) => $q->where('status', 'completed'))
            ->sum(DB::raw('price * quantity'));

        $totalSales = OrderItem::where('seller_id', $user->id)
            ->whereHas('order', fn($q) => $q->where('status', 'completed'))
            ->count();

        // Simple day-by-day sales for the chart (last 7 days)
        $chartData = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = now()->subDays($i)->format('Y-m-d');
            $sales = OrderItem::where('seller_id', $user->id)
                ->whereDate('created_at', $date)
                ->whereHas('order', fn($q) => $q->where('status', 'completed'))
                ->count();
            $chartData[] = $sales;
        }

        return Inertia::render('analytics', [
            'stats' => [
                'main_metric' => ['name' => 'Total Pendapatan', 'value' => 'Rp ' . number_format($totalRevenue, 0, ',', '.'), 'change' => '+100%', 'icon' => 'trending_up', 'color' => 'text-green-400'],
                'secondary_metric' => ['name' => 'Item Terjual', 'value' => $totalSales . ' Kartu', 'change' => 'Lifetime', 'icon' => 'bar_chart', 'color' => 'text-[#00e5ff]'],
                'sentiment' => ['name' => 'Seller Performance', 'value' => 'EXCELLENT', 'change' => 'Trust Level High', 'icon' => 'speed', 'color' => 'text-amber-400']
            ],
            'chartData' => $chartData
        ]);
    }
}
