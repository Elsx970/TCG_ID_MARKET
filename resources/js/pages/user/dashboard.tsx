import React from 'react';
import CollectorLayout from '../../layouts/collector-layout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function DashboardOverview({ cards, totalValue, activeOrdersCount }: any) {
    const cardCount = cards?.length ?? 0;

    return (
        <CollectorLayout>
            <Head title="My Vault - TCG ID" />
            
            {/* Hero Metrics: Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 mb-8">
                {/* Main Stat: Card Counts */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[#1a2228] p-6 rounded-xl relative overflow-hidden group border border-white/5">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <span className="material-symbols-outlined text-6xl text-[#00e5ff]">database</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Total Koleksi</p>
                        <h3 className="text-2xl font-black text-white">{cardCount} <span className="text-sm font-normal text-slate-500">Kartu</span></h3>
                        <div className="flex items-center gap-2 mt-4">
                            <span className="text-[10px] px-2 py-0.5 bg-[#00e5ff]/10 text-[#00e5ff] rounded-full font-bold">The Vault</span>
                        </div>
                    </div>
                    <div className="bg-[#1a2228] p-6 rounded-xl relative overflow-hidden group border border-white/5">
                        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Estimasi Nilai</p>
                        <h3 className="text-2xl font-black text-[#00e5ff] italic font-serif">Rp {Number(totalValue ?? 0).toLocaleString('id-ID')}</h3>
                        <div className="flex items-center gap-2 mt-4">
                            <span className="text-[10px] px-2 py-0.5 bg-green-500/10 text-green-400 rounded-full font-bold">Market Price</span>
                        </div>
                    </div>
                    <div className="bg-[#1a2228] p-6 rounded-xl relative overflow-hidden group border border-white/5 border-l-4 border-amber-500/50">
                        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Pesanan Aktif</p>
                        <h3 className="text-2xl font-black text-amber-500">{activeOrdersCount ?? 0}</h3>
                        <div className="flex items-center gap-2 mt-4">
                            <Link href="/orders" className="text-[10px] text-amber-500 font-bold uppercase tracking-widest hover:underline">Pantau Pesanan &rarr;</Link>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="lg:col-span-4 bg-[#1a2228] p-6 rounded-xl flex flex-col justify-between border border-white/5 border-l-4 border-[#00e5ff]">
                    <div>
                        <p className="text-xs font-semibold text-slate-500 mb-4 uppercase tracking-widest">Collector Actions</p>
                        <div className="space-y-3">
                            <Link href="/buyer/marketplace" className="w-full py-3 px-4 bg-gradient-to-r from-[#c3f5ff] to-[#00e5ff] text-[#001f24] font-bold rounded-xl flex items-center gap-3 hover:brightness-110 transition-all">
                                <span className="material-symbols-outlined text-sm">storefront</span>
                                Temukan Kartu Baru
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Inventory Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-12 space-y-6">
                    <div className="bg-[#1a2228]/50 p-8 rounded-xl border border-white/5">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-white">Koleksi Terakhir</h3>
                            <Link href="/buyer/dashboard" className="text-[10px] font-bold text-[#00e5ff] uppercase tracking-widest hover:underline">Lihat Semua</Link>
                        </div>
                        {cards && cards.length > 0 ? (
                            <div className="space-y-4">
                                {cards.slice(0, 5).map((card: any) => (
                                    <div key={card.id} className="flex items-center justify-between p-4 bg-[#1a2228] border border-white/5 rounded-xl hover:border-[#00e5ff]/30 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-16 bg-[#232d36] rounded-lg flex items-center justify-center overflow-hidden border border-white/5 group-hover:scale-105 transition-transform">
                                                {card.image_url ? (
                                                    <img src={card.image_url} className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="material-symbols-outlined text-slate-600">style</span>
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white group-hover:text-[#00e5ff] transition-colors">{card.name}</h4>
                                                <p className="text-xs text-slate-500">{card.game_type} • {card.set_name}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-[#00e5ff]">Rp {Number(card.price).toLocaleString('id-ID')}</p>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest">{card.condition}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-16 text-center text-slate-500">
                                <span className="material-symbols-outlined text-6xl opacity-30 mb-4 block">database</span>
                                <p className="font-semibold text-lg text-white mb-1">Vault Anda Masih Kosong</p>
                                <p className="text-sm mb-6">Mulai bangun koleksi TCG impian Anda sekarang.</p>
                                <Link href="/buyer/marketplace" className="px-6 py-3 bg-gradient-to-r from-[#c3f5ff] to-[#00e5ff] text-[#001f24] font-bold rounded-xl inline-flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">storefront</span>
                                    Buka Marketplace
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </CollectorLayout>
    );
}
