import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import TcgLayout from '../layouts/tcg-layout';
import CollectorLayout from '../layouts/collector-layout';

export default function Analytics({ stats, chartData }: any) {
    const { props } = usePage();
    const auth: any = props.auth;
    const isAdmin = auth?.user?.is_admin;

    const Layout = isAdmin ? TcgLayout : CollectorLayout;

    // Use dynamic stats from props or defaults
    const metrics = stats ? [
        stats.main_metric,
        stats.secondary_metric,
        stats.sentiment,
    ] : [
        { name: 'Average Market Price', value: 'Rp 4,250,000', change: '+12.5%', icon: 'trending_up', color: 'text-green-400' },
        { name: 'Total Volume (24h)', value: '1,420 Cards', change: '+5.2%', icon: 'bar_chart', color: 'text-[#00e5ff]' },
        { name: 'Market Sentiment', value: 'BULLISH', change: 'Strong Buy', icon: 'speed', color: 'text-amber-400' },
    ];

    const chartValues = chartData || [40, 60, 45, 70, 55, 80, 65, 90, 75, 100];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <Layout>
            <Head title="Price Trends - TCG ID" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">{isAdmin ? 'Sales Analytics' : 'Price Trends & Analytics'}</h1>
                    <p className="text-slate-500 text-lg">{isAdmin ? 'Pantau performa penjualan dan pendapatan Anda.' : 'Pantau fluktuasi harga pasar TCG secara real-time.'}</p>
                </div>
                <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
                    <button className="px-4 py-2 bg-[#00e5ff] text-[#0c141b] rounded-lg text-[10px] font-black uppercase tracking-tighter">7 Days</button>
                    <button className="px-4 py-2 text-slate-500 hover:text-white rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all">30 Days</button>
                    <button className="px-4 py-2 text-slate-500 hover:text-white rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all">All Time</button>
                </div>
            </div>

            {/* Price Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {metrics.map((card: any, i: number) => (
                    <div key={i} className="bg-[#1a2228] p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-all transform group-hover:scale-110">
                            <span className="material-symbols-outlined text-7xl">{card.icon}</span>
                        </div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{card.name}</p>
                        <h3 className="text-3xl font-black text-white mb-4 tracking-tighter">{card.value}</h3>
                        <div className={`flex items-center gap-2 font-bold text-xs ${card.color}`}>
                            <span className="material-symbols-outlined text-sm">{card.icon}</span>
                            {card.change}
                        </div>
                    </div>
                ))}
            </div>

            {/* Visual Placeholder for Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                <div className="bg-[#1a2228] aspect-[16/9] rounded-3xl border border-white/5 p-8 flex flex-col">
                    <h4 className="text-white font-bold mb-8 flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#00e5ff]">show_chart</span>
                        {isAdmin ? 'Volume Penjualan (7 Hari Terakhir)' : 'Trend Harga (Charizard Base Set)'}
                    </h4>
                    <div className="flex-1 flex items-end gap-2 px-4">
                        {chartValues.map((h: number, i: number) => (
                            <div key={i} className="flex-1 bg-gradient-to-t from-[#00e5ff]/40 to-[#00e5ff]/10 rounded-t-lg group relative cursor-pointer hover:from-[#00e5ff]/60 transition-all" style={{ height: `${Math.max(10, h * 10)}%` }}>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[8px] font-black px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h} {isAdmin ? 'Sales' : 'k'}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex justify-between px-4 text-[8px] text-slate-500 font-bold uppercase tracking-widest leading-loose">
                        {days.map(day => <span key={day}>{day}</span>)}
                    </div>
                </div>

                <div className="bg-[#1a2228] aspect-[16/9] rounded-3xl border border-white/5 p-8 flex flex-col justify-center items-center text-center">
                    <div className="w-20 h-20 bg-amber-400/5 rounded-full flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-5xl text-amber-400 opacity-40">query_stats</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{isAdmin ? 'Target Penjualan Bulanan' : 'Kalkulator ROI Koleksi'}</h3>
                    <p className="text-xs text-slate-500 max-w-xs mb-8 opacity-60">
                        {isAdmin ? 'Tetapkan dan pantau target pendapatan Anda untuk memaksimalkan keuntungan bisnis TCG Anda.' : 'Pantau pertumbuhan investasi kartu Anda secara otomatis berdasarkan harga pasar terkini.'}
                    </p>
                    <button 
                        onClick={() => toast.info('Fitur ini akan segera hadir!')}
                        className="px-8 py-3 bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all">
                        {isAdmin ? 'Edit Target' : 'Buka Kalkulator'}
                    </button>
                </div>
            </div>
        </Layout>
    );
}
