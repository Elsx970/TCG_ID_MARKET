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
    public function adminIndex()
    {
        $user = Auth::user();
        if (!$user->is_admin) abort(403);
        
        $orders = Order::with(['items.card', 'user'])
            ->latest()
            ->get();

        $stats = [
            'pending' => Order::where('status', 'pending')->count(),
            'processing' => Order::where('status', 'processing')->count(),
            'shipped' => Order::where('status', 'shipped')->count(),
            'completed' => Order::where('status', 'completed')->count(),
        ];

        return Inertia::render('orders', [
            'orders' => $orders,
            'stats' => $stats,
            'layout' => 'admin'
        ]);
    }

    public function index()
    {
        $user = Auth::user();
        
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

        return Inertia::render('orders', [
            'orders' => $orders,
            'stats' => $stats,
            'layout' => 'buyer'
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

    public function analytics(Request $request)
    {
        $user = Auth::user();
        $timeframe = $request->query('timeframe', '7days');
        
        $startDate = null;
        $chartTitleSuffix = '(7 Hari Terakhir)';
        
        if ($timeframe === '7days') {
            $startDate = now()->subDays(7)->startOfDay();
        } elseif ($timeframe === '30days') {
            $startDate = now()->subDays(30)->startOfDay();
            $chartTitleSuffix = '(30 Hari Terakhir)';
        } elseif ($timeframe === 'alltime') {
            $startDate = null;
            $chartTitleSuffix = '(Sepanjang Waktu)';
        }

        if (!$user->is_admin) {
            $spendingQuery = Order::where('user_id', $user->id)->where('status', 'completed');
            if ($startDate) {
                $spendingQuery->where('created_at', '>=', $startDate);
            }
            $totalSpending = $spendingQuery->sum('total_price');
            
            $activeOrdersQuery = Order::where('user_id', $user->id)->whereIn('status', ['pending', 'processing', 'shipped']);
            if ($startDate) {
                $activeOrdersQuery->where('created_at', '>=', $startDate);
            }
            $activeOrders = $activeOrdersQuery->count();
            
            return Inertia::render('analytics', [
                'timeframe' => $timeframe,
                'chartTitleSuffix' => $chartTitleSuffix,
                'stats' => [
                    'main_metric' => ['name' => 'Total Pengeluaran', 'value' => 'Rp ' . number_format($totalSpending, 0, ',', '.'), 'change' => $timeframe === 'alltime' ? 'Lifetime' : $chartTitleSuffix, 'icon' => 'payments', 'color' => 'text-green-400'],
                    'secondary_metric' => ['name' => 'Pesanan Aktif', 'value' => $activeOrders . ' Transaksi', 'change' => 'Periode Terpilih', 'icon' => 'shopping_cart', 'color' => 'text-[#00e5ff]'],
                    'sentiment' => ['name' => 'Status Kolektor', 'value' => 'ELITE', 'change' => 'Verified Buyer', 'icon' => 'verified', 'color' => 'text-amber-400']
                ]
            ]);
        }

        $revenueQuery = OrderItem::where('seller_id', $user->id)
            ->whereHas('order', fn($q) => $q->where('status', 'completed'));
        if ($startDate) {
            $revenueQuery->where('created_at', '>=', $startDate);
        }
        $totalRevenue = $revenueQuery->sum(DB::raw('price * quantity'));

        $salesQuery = OrderItem::where('seller_id', $user->id)
            ->whereHas('order', fn($q) => $q->where('status', 'completed'));
        if ($startDate) {
            $salesQuery->where('created_at', '>=', $startDate);
        }
        $totalSales = $salesQuery->sum('quantity');

        $chartData = [];
        $chartLabels = [];
        
        if ($timeframe === 'alltime') {
            for ($i = 11; $i >= 0; $i--) {
                $dateMonth = now()->subMonths($i);
                $sales = OrderItem::where('seller_id', $user->id)
                    ->whereYear('created_at', $dateMonth->year)
                    ->whereMonth('created_at', $dateMonth->month)
                    ->whereHas('order', fn($q) => $q->where('status', 'completed'))
                    ->sum('quantity');
                $chartData[] = $sales;
                $chartLabels[] = $dateMonth->format('M');
            }
        } elseif ($timeframe === '30days') {
            for ($i = 9; $i >= 0; $i--) {
                $endInterval = now()->subDays($i * 3);
                $startInterval = $endInterval->copy()->subDays(2);
                $sales = OrderItem::where('seller_id', $user->id)
                    ->whereBetween('created_at', [$startInterval->startOfDay(), $endInterval->endOfDay()])
                    ->whereHas('order', fn($q) => $q->where('status', 'completed'))
                    ->sum('quantity');
                $chartData[] = $sales;
                $chartLabels[] = $endInterval->format('d/m');
            }
        } else {
            for ($i = 6; $i >= 0; $i--) {
                $date = now()->subDays($i);
                $sales = OrderItem::where('seller_id', $user->id)
                    ->whereDate('created_at', $date->format('Y-m-d'))
                    ->whereHas('order', fn($q) => $q->where('status', 'completed'))
                    ->sum('quantity');
                $chartData[] = $sales;
                $chartLabels[] = $date->format('D');
            }
        }

        return Inertia::render('analytics', [
            'timeframe' => $timeframe,
            'chartTitleSuffix' => $chartTitleSuffix,
            'stats' => [
                'main_metric' => ['name' => 'Total Pendapatan', 'value' => 'Rp ' . number_format($totalRevenue, 0, ',', '.'), 'change' => $chartTitleSuffix, 'icon' => 'trending_up', 'color' => 'text-green-400'],
                'secondary_metric' => ['name' => 'Item Terjual', 'value' => $totalSales . ' Kartu', 'change' => 'Periode Terpilih', 'icon' => 'bar_chart', 'color' => 'text-[#00e5ff]'],
                'sentiment' => ['name' => 'Seller Performance', 'value' => 'EXCELLENT', 'change' => 'Trust Level High', 'icon' => 'speed', 'color' => 'text-amber-400']
            ],
            'chartData' => $chartData,
            'chartLabels' => $chartLabels
        ]);
    }
}
