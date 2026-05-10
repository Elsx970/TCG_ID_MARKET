<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Card;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Panggil AdminSeeder yang sudah ada
        $this->call(AdminSeeder::class);

        $admin = User::where('email', 'admin@admin.com')->first();

        // Data Sample Kartu
        $cards = [
            [
                'name' => 'Charizard VMAX',
                'game_type' => 'Pokémon TCG',
                'set_name' => 'Shining Fates',
                'rarity' => 'Shiny Rare',
                'condition' => 'GEM MINT 10',
                'price' => 2500000,
                'user_id' => $admin->id,
            ],
            [
                'name' => 'Pikachu Illustrator',
                'game_type' => 'Pokémon TCG',
                'set_name' => 'Promo',
                'rarity' => 'Unique',
                'condition' => 'NM',
                'price' => 15000000,
                'user_id' => $admin->id,
            ],
            [
                'name' => 'Blue-Eyes White Dragon',
                'game_type' => 'Yu-Gi-Oh!',
                'set_name' => 'Legendary Collection',
                'rarity' => 'Ultra Rare',
                'condition' => 'MINT',
                'price' => 1200000,
                'user_id' => $admin->id,
            ],
             [
                'name' => 'Monkey D. Luffy',
                'game_type' => 'One Piece TCG',
                'set_name' => 'Romance Dawn',
                'rarity' => 'Parallel Rare',
                'condition' => 'NM',
                'price' => 850000,
                'user_id' => $admin->id,
            ],
        ];

        foreach ($cards as $cardData) {
            Card::create($cardData);
        }
    }
}
