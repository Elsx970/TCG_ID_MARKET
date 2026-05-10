import React from 'react';
import TcgLayout from '../layouts/tcg-layout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function DashboardOverview({ cards, totalValue, activeOrdersCount }: any) {
    const cardCount = cards?.length ?? 0;

    return (
        <TcgLayout>
            <Head title="Overview - TCG ID" />
            
            {/* Hero Metrics: Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 mb-8">
                {/* Main Stat: Card Counts */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-surface-container p-6 rounded-xl relative overflow-hidden group border border-white/5 shadow-xl">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <span className="material-symbols-outlined text-6xl">database</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Total Kartu</p>
                        <h3 className="text-2xl font-black text-on-surface italic font-serif tracking-tighter">{cardCount} <span className="text-sm font-normal text-slate-500">Unit</span></h3>
                        <div className="flex items-center gap-2 mt-4">
                            <span className="text-[10px] px-2 py-0.5 bg-primary-container/10 text-primary-fixed-dim rounded-full font-bold">Inventori</span>
                        </div>
                    </div>
                    <div className="bg-surface-container p-6 rounded-xl relative overflow-hidden group border border-white/5 shadow-xl">
                        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Total Nilai Aset</p>
                        <h3 className="text-2xl font-black text-primary-fixed-dim italic font-serif tracking-tighter">Rp {Number(totalValue ?? 0).toLocaleString('id-ID')}</h3>
                        <div className="flex items-center gap-2 mt-4">
                            <span className="text-[10px] px-2 py-0.5 bg-primary-container/10 text-primary-fixed-dim rounded-full font-bold">Estimasi</span>
                        </div>
                    </div>
                    <div className="bg-surface-container p-6 rounded-xl relative overflow-hidden group border border-white/5 shadow-xl border-l-4 border-amber-500/50">
                        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Pesanan Aktif</p>
                        <h3 className="text-2xl font-black text-amber-500 italic font-serif tracking-tighter">{activeOrdersCount ?? 0}</h3>
                        <div className="flex items-center gap-2 mt-4">
                            <Link href="/orders" className="text-[10px] text-amber-500 font-bold uppercase tracking-widest hover:underline">Kelola Pesanan &rarr;</Link>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="lg:col-span-4 bg-surface-container p-6 rounded-xl flex flex-col justify-between border-l-4 border-secondary-container">
                    <div>
                        <p className="text-xs font-semibold text-slate-500 mb-4 uppercase tracking-widest">Aksi Cepat</p>
                        <div className="space-y-3">
                            <Link href="/admin/inventory" className="w-full py-3 px-4 bg-gradient-to-r from-[#c3f5ff] to-[#00e5ff] text-[#001f24] font-bold rounded-xl flex items-center gap-3 hover:brightness-110 transition-all">
                                <span className="material-symbols-outlined text-sm">add</span>
                                Tambah Kartu Baru
                            </Link>
                            <Link href="/orders" className="w-full py-3 px-4 bg-surface-container-highest text-on-surface font-semibold rounded-xl flex items-center gap-3 hover:bg-white/10 transition-all">
                                <span className="material-symbols-outlined text-sm">shopping_cart</span>
                                Kelola Pesanan
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Inventory Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-12 space-y-6">
                    <div className="bg-surface-container-low p-8 rounded-xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-on-surface">Kartu Terakhir Ditambahkan</h3>
                            <Link href="/admin/inventory" className="text-[10px] font-bold text-primary-container uppercase tracking-widest hover:underline">Lihat Semua</Link>
                        </div>
                        {cards && cards.length > 0 ? (
                            <div className="space-y-4">
                                {cards.slice(0, 5).map((card: any) => (
                                    <div key={card.id} className="flex items-center justify-between p-4 bg-surface-container rounded-xl hover:bg-surface-container-high transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-16 bg-surface-container-highest rounded-lg flex items-center justify-center overflow-hidden">
                                                {card.image_url ? (
                                                    <img src={card.image_url} alt={card.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="material-symbols-outlined text-slate-600">style</span>
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-on-surface">{card.name}</h4>
                                                <p className="text-xs text-slate-500">{card.game_type} • {card.set_name}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-primary-container">Rp {Number(card.price).toLocaleString('id-ID')}</p>
                                            <p className="text-[10px] text-slate-500">{card.condition}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-16 text-center text-slate-500">
                                <span className="material-symbols-outlined text-5xl opacity-30 mb-4 block">inventory_2</span>
                                <p className="font-semibold text-lg text-white mb-1">Inventori Masih Kosong</p>
                                <p className="text-sm mb-6">Mulai tambahkan kartu koleksi Anda.</p>
                                <Link href="/admin/inventory" className="px-6 py-3 bg-gradient-to-r from-[#c3f5ff] to-[#00e5ff] text-[#001f24] font-bold rounded-xl inline-flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">add</span>
                                    Tambah Kartu Pertama
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </TcgLayout>
    );
}
