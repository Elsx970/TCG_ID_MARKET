<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Inertia\Inertia;
use App\Models\Card;

use App\Models\Order;
use App\Models\OrderItem;

class CardController extends Controller
{
    public function dashboardIndex()
    {
        $user = auth()->user();
        $cards = $user ? $user->cards()->latest()->get() : collect([]);
        $totalValue = $user ? $user->cards()->sum('price') : 0;
        
        $activeOrdersCount = Order::whereHas('items', function ($query) use ($user) {
            $query->where('seller_id', $user->id);
        })->whereNotIn('status', ['completed', 'cancelled'])->count();

        return Inertia::render('DashboardOverview', [
            'cards' => $cards,
            'totalValue' => $totalValue,
            'activeOrdersCount' => $activeOrdersCount,
        ]);
    }

    public function buyerDashboardIndex()
    {
        $user = auth()->user();
        $cards = $user ? $user->cards()->latest()->get() : collect([]);
        $totalValue = $user ? $user->cards()->sum('price') : 0;
        
        $activeOrdersCount = Order::where('user_id', $user->id)
            ->whereNotIn('status', ['completed', 'cancelled'])
            ->count();

        return Inertia::render('user/dashboard', [
            'cards' => $cards,
            'totalValue' => $totalValue,
            'activeOrdersCount' => $activeOrdersCount,
        ]);
    }

    public function inventoryIndex()
    {
        $user = auth()->user();
        $cards = $user ? $user->cards()->latest()->get() : collect([]);

        return Inertia::render('inventory', [
            'cards' => $cards
        ]);
    }

    public function marketIndex(Request $request)
    {
        $query = Card::query();

        // Fitur Pencarian (Search)
        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        // Fitur Filter Game Type
        if ($request->filled('game') && $request->game !== 'All') {
            $query->where('game_type', $request->game);
        }

        // Fitur Pengurutan (Sort)
        if ($request->filled('sort')) {
            if ($request->sort === 'highest') {
                $query->orderBy('price', 'desc');
            } elseif ($request->sort === 'lowest') {
                $query->orderBy('price', 'asc');
            } else {
                $query->latest(); // Terbaru
            }
        } else {
            $query->latest(); // Default
        }

        $cards = $query->paginate(12)->withQueryString();

        return Inertia::render('user/Marketplace', [
            'cards' => $cards,
            'filters' => (object) $request->only(['search', 'game', 'sort'])
        ]);
    }

    public function show($id)
    {
        $card = Card::findOrFail($id);
        $similarCards = Card::where('id', '!=', $id)
            ->where(function ($q) use ($card) {
                $q->where('game_type', $card->game_type)
                  ->orWhere('rarity', $card->rarity);
            })
            ->latest()
            ->take(4)
            ->get();

        return Inertia::render('user/ProductDetail', [
            'card' => $card,
            'similarCards' => $similarCards,
        ]);
    }

    public function store(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'game_type' => 'nullable|string|max:255',
            'set_name' => 'nullable|string|max:255',
            'rarity' => 'nullable|string|max:255',
            'condition' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $validated['user_id'] = auth()->id();

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('cards', 'public');
            $validated['image_url'] = '/storage/' . $path;
        }

        unset($validated['image']);
        
        Card::create($validated);

        return redirect()->back()->with('message', 'Kartu berhasil ditambahkan!');
    }

    public function update(\Illuminate\Http\Request $request, $id)
    {
        $card = Card::findOrFail($id);
        
        // Pastikan hanya pemilik yang bisa mengedit
        if ($card->user_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'game_type' => 'nullable|string|max:255',
            'set_name' => 'nullable|string|max:255',
            'rarity' => 'nullable|string|max:255',
            'condition' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            // Opsional: Hapus gambar lama jika ada Storage::delete()
            $path = $request->file('image')->store('cards', 'public');
            $validated['image_url'] = '/storage/' . $path;
        }

        unset($validated['image']);
        
        $card->update($validated);

        return redirect()->back()->with('message', 'Kartu berhasil diperbarui!');
    }

    public function destroy($id)
    {
        $card = Card::findOrFail($id);

        if ($card->user_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        $card->delete();

        return redirect()->back()->with('message', 'Kartu berhasil dihapus permanen!');
    }
}
