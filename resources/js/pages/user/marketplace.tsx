import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import CollectorLayout from '../../layouts/collector-layout';

export default function Marketplace({ cards, filters }: any) {
    const cardData = cards?.data ?? cards ?? [];
    const pagination = cards?.links ? cards : null;

    const [search, setSearch] = useState(typeof filters?.search === 'string' ? filters.search : '');
    const [game, setGame] = useState(typeof filters?.game === 'string' ? filters.game : 'All');
    const [sort, setSort] = useState(typeof filters?.sort === 'string' ? filters.sort : 'latest');

    // Debounced search logic untuk Real-time search otomatis
    useEffect(() => {
        const timeout = setTimeout(() => {
            if (search !== (filters?.search || '') || game !== (filters?.game || 'All') || sort !== (filters?.sort || 'latest')) {
                router.get('/buyer/marketplace', { search, game, sort }, {
                    preserveState: true,
                    replace: true,
                    preserveScroll: true
                });
            }
        }, 300);
        return () => clearTimeout(timeout);
    }, [search, game, sort]);

    return (
        <CollectorLayout>
            <Head title="Marketplace - TCG ID" />
            
            {/* Header Section dengan Search & Filter */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/5">
                <div className="lg:max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 mb-4">
                        <span className="material-symbols-outlined text-amber-500 text-xs">storefront</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Katalog Global</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-6 uppercase font-serif italic">Pasar Penjualan.</h1>
                    
                    {/* Search Bar Premium */}
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-amber-500 transition-colors">search</span>
                        </div>
                        <input 
                            type="text" 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama kartu, karakter, atau set id..." 
                            className="bg-[#0a0d13] border border-white/10 text-white text-sm rounded-2xl block w-full pl-12 p-4 focus:ring-amber-500 focus:border-amber-500 transition-all font-medium placeholder-slate-500 shadow-inner"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-500 hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-sm">close</span>
                            </button>
                        )}
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 lg:shrink-0">
                    <div className="relative">
                        <select 
                            value={game}
                            onChange={(e) => setGame(e.target.value)}
                            className="appearance-none h-14 pl-6 pr-12 rounded-xl bg-white/[0.02] border border-white/10 text-slate-300 font-bold hover:bg-white/5 transition-all text-sm tracking-wide focus:ring-amber-500 focus:border-amber-500 outline-none w-full cursor-pointer"
                        >
                            <option value="All" className="bg-slate-900">Semua Game</option>
                            <option value="Pokémon TCG" className="bg-slate-900">Pokémon TCG</option>
                            <option value="Yu-Gi-Oh!" className="bg-slate-900">Yu-Gi-Oh!</option>
                            <option value="Magic: The Gathering" className="bg-slate-900">Magic: The Gathering</option>
                            <option value="One Piece TCG" className="bg-slate-900">One Piece TCG</option>
                            <option value="Digimon TCG" className="bg-slate-900">Digimon TCG</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">arrow_drop_down</span>
                    </div>

                    <div className="relative">
                        <select 
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="appearance-none h-14 pl-12 pr-12 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 text-amber-500 font-black shadow-lg hover:shadow-orange-500/10 transition-all text-sm tracking-wider uppercase focus:ring-amber-500 focus:border-amber-500 outline-none w-full cursor-pointer"
                        >
                            <option value="latest" className="bg-slate-900 text-white">Terbaru Digelar</option>
                            <option value="highest" className="bg-slate-900 text-white">Harga Termahal</option>
                            <option value="lowest" className="bg-slate-900 text-white">Harga Termurah</option>
                        </select>
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-amber-500 pointer-events-none text-sm">sort</span>
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-amber-500 pointer-events-none">arrow_drop_down</span>
                    </div>
                </div>
            </div>

            {/* Content Display: Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {cardData && cardData.length > 0 ? cardData.map((card: any) => (
                    <Link 
                        key={card.id} 
                        href={`/buyer/product/${card.id}`}
                        className="bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden hover:shadow-[0_20px_40px_rgba(245,158,11,0.1)] hover:border-amber-500/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col"
                    >
                        {/* Image Showcase */}
                        <div className="relative aspect-[3/4] bg-gradient-to-b from-[#0a0d13] to-[#05070a] flex items-center justify-center p-6 border-b border-white/5">
                            {/* Decorative background glow on hover */}
                            <div className="absolute inset-0 bg-amber-500/20 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {card.image_url ? (
                                <img src={card.image_url} alt={card.name} className={`w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-2deg] relative z-10 ${card.stock < 1 ? 'grayscale opacity-60' : ''}`} />
                            ) : (
                                <div className="w-40 md:w-48 aspect-[2.5/3.5] bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-2xl flex flex-col items-center justify-center border-4 border-slate-700/50 transform group-hover:rotate-y-12 transition-transform duration-500 relative z-10">
                                    <span className="material-symbols-outlined text-5xl text-slate-600 mb-2">style</span>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{card.game_type || 'CARD'}</span>
                                </div>
                            )}
                            
                            {/* Rarity & Condition Badges */}
                            <div className="absolute top-4 inset-x-4 flex justify-between z-20">
                                {card.stock < 1 ? (
                                    <div className="px-3 py-1 bg-red-600/90 backdrop-blur-md rounded-full text-white text-[10px] font-black tracking-widest uppercase shadow-lg">
                                        Sold Out
                                    </div>
                                ) : card.rarity ? (
                                    <div className="px-3 py-1 bg-gradient-to-r from-amber-500/90 to-orange-500/90 backdrop-blur-md rounded-full text-black text-[10px] font-black tracking-widest uppercase shadow-lg">
                                        {card.rarity}
                                    </div>
                                ) : <div />}
                                
                                <div className="flex items-center gap-1.5 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase border border-white/10 shadow-lg">
                                    <span className="material-symbols-outlined text-[12px] text-green-400">verified</span>
                                    {card.condition}
                                </div>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-white/[0.02] to-transparent">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mb-1">{card.set_name || 'Set Tidak Diketahui'}</div>
                                    <h3 className="font-black text-lg text-white mb-1 group-hover:text-amber-400 transition-colors leading-tight">{card.name}</h3>
                                </div>
                            </div>
                            
                            <div className="mt-auto pt-4 border-t border-white/5 flex items-end justify-between">
                                <div>
                                    <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Harga Beli</div>
                                    <div className="text-xl font-black text-white group-hover:text-amber-400 transition-colors">Rp {Number(card.price).toLocaleString('id-ID')}</div>
                                </div>
                                <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all bg-[#0a0d13] ${card.stock < 1 ? 'border-red-500/20 text-red-500/50' : 'border-white/10 group-hover:bg-amber-500 group-hover:border-amber-500 text-slate-400 group-hover:text-black'}`}>
                                    <span className="material-symbols-outlined text-sm font-black">{card.stock < 1 ? 'block' : 'shopping_cart'}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                )) : (
                    <div className="col-span-full py-32 flex flex-col items-center justify-center text-slate-500 border border-dashed border-white/10 rounded-[3rem] bg-white/[0.01]">
                        <span className="material-symbols-outlined text-6xl mb-6 opacity-50 bg-white/5 w-24 h-24 rounded-full flex items-center justify-center">search_off</span>
                        <h3 className="text-2xl font-black text-white mb-3 font-serif italic">Pasar Sedang Kosong.</h3>
                        <p className="max-w-md text-center leading-relaxed">Belum ada penyortir atau penjual yang melepas kartu koleksinya di sini. Cek lagi nanti atau jadi yang pertama menjual!</p>
                    </div>
                )}
            </div>

            {/* Pagination Premium */}
            {pagination && pagination.last_page > 1 && (
                <div className="mt-16 flex justify-center">
                    <div className="flex gap-2 bg-white/[0.02] p-2 rounded-full border border-white/5">
                        {/* Prev Button */}
                        <button 
                            onClick={() => pagination.prev_page_url && router.get(pagination.prev_page_url, {}, { preserveState: true, preserveScroll: true })}
                            disabled={!pagination.prev_page_url}
                            className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-colors ${pagination.prev_page_url ? 'text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer' : 'text-slate-700 cursor-not-allowed'}`}
                        >Prev</button>
                        
                        {/* Page Numbers */}
                        {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map((page) => (
                            <button 
                                key={page}
                                onClick={() => router.get(`/buyer/marketplace?page=${page}`, { search, game, sort }, { preserveState: true, preserveScroll: true })}
                                className={`w-10 h-10 rounded-full font-black flex items-center justify-center transition-all ${
                                    page === pagination.current_page 
                                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]' 
                                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                            >{page}</button>
                        ))}
                        
                        {/* Next Button */}
                        <button 
                            onClick={() => pagination.next_page_url && router.get(pagination.next_page_url, {}, { preserveState: true, preserveScroll: true })}
                            disabled={!pagination.next_page_url}
                            className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-colors ${pagination.next_page_url ? 'text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer' : 'text-slate-700 cursor-not-allowed'}`}
                        >Next</button>
                    </div>
                </div>
            )}
        </CollectorLayout>
    );
}
