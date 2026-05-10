import React, { useState, useRef } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { toast } from 'sonner';
import CollectorLayout from '../../layouts/collector-layout';

export default function ProductDetail({ card, similarCards }: any) {
    const boxRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!boxRef.current) return;
        const rect = boxRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Kalkulasi persentase rotasi (maksimal 15 derajat untuk box display besar agar natural)
        const xPct = x / rect.width - 0.5;
        const yPct = y / rect.height - 0.5;
        
        setTilt({ 
            x: yPct * -15, 
            y: xPct * 15,
            glareX: (x / rect.width) * 100,
            glareY: (y / rect.height) * 100
        });
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
    };

    return (
        <CollectorLayout>
            <Head title={`${card.name} - TCG ID`} />
            
            <div className="mb-8">
                <Link href="/buyer/marketplace" className="inline-flex items-center text-slate-500 hover:text-amber-500 transition-colors gap-2 text-[10px] font-black uppercase tracking-widest bg-white/[0.02] border border-white/5 py-2 px-4 rounded-full">
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Kembali ke Katalog
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
                {/* Product Image Stage (Fully Interactive 3D Card) */}
                <div className="lg:col-span-5 relative perspective-[1200px] flex items-center justify-center py-6">
                    {/* Radial Glow Setup */}
                    <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
                        <div className="w-[80%] h-[80%] bg-amber-500/20 blur-[100px] rounded-full"></div>
                    </div>
                    
                    <div 
                        ref={boxRef}
                        onMouseMove={handleMouseMove}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={handleMouseLeave}
                        className="w-full max-w-[450px] aspect-[2.5/3.5] relative z-10 cursor-crosshair transform-gpu"
                        style={{
                            transform: isHovered 
                                ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.08, 1.08, 1.08)` 
                                : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                            transition: isHovered ? 'none' : 'transform 0.5s ease-out',
                            transformStyle: 'preserve-3d'
                        }}
                    >
                        {/* Efek Kartu Murni FULL (Tanpa Kotak Hitam) */}
                        {card.image_url ? (
                            <>
                                <img 
                                    src={card.image_url} 
                                    alt={card.name} 
                                    className="w-full h-full object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)] relative z-20" 
                                />
                                {/* Interactive Holographic Glare langsung menempel ke ukuran gambar */}
                                <div 
                                    className="absolute inset-0 z-30 pointer-events-none mix-blend-color-dodge transition-opacity duration-300 rounded-[2rem] overflow-hidden"
                                    style={{
                                        opacity: isHovered ? 0.4 : 0,
                                        backgroundImage: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 230, 150, 0.5) 0%, transparent 60%)`,
                                    }}
                                ></div>
                            </>
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2rem] shadow-[0_40px_50px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center border-4 border-slate-700/50 relative z-20">
                                <span className="material-symbols-outlined text-8xl text-slate-600 mb-4 drop-shadow-md">style</span>
                                <span className="text-sm font-black text-slate-500 uppercase tracking-[0.3em] drop-shadow-md">{card.game_type || 'KARTU'}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Info Stage */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-500/30 rounded-full text-amber-500 text-[10px] font-black tracking-widest uppercase mb-6 w-fit shadow-lg shadow-amber-500/5">
                        <span className="material-symbols-outlined text-[14px]">verified</span>
                        Terverifikasi Asli
                    </div>
                    
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-tight font-serif italic">{card.name}</h1>
                    
                    <div className="flex flex-wrap items-center gap-6 mb-10 text-slate-400 bg-white/[0.02] p-4 rounded-2xl border border-white/5 w-fit">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-amber-500 text-base">style</span>
                            <span className="text-xs font-bold uppercase tracking-widest">{card.set_name || 'Set Tidak Diketahui'}</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-slate-700"></div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-orange-400 text-base">stars</span>
                            <span className="text-xs font-bold uppercase tracking-widest">{card.rarity || 'Common'}</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-slate-700"></div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
                            <span className="text-xs font-bold uppercase tracking-widest">{card.condition || 'NM-M'}</span>
                        </div>
                    </div>

                    <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-8 md:p-10 rounded-[2.5rem] mb-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[80px] pointer-events-none"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-2">
                                <div className="text-[10px] uppercase font-black text-amber-500 tracking-[0.2em] flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[14px]">sell</span>
                                    Harga Kolektor
                                </div>
                                {card.stock > 0 ? (
                                    <div className="text-[10px] uppercase font-black text-green-400 tracking-[0.2em] flex items-center gap-1 bg-green-900/40 px-2 py-0.5 rounded border border-green-500/20">
                                        {card.stock} Tersedia
                                    </div>
                                ) : (
                                    <div className="text-[10px] uppercase font-black text-red-500 tracking-[0.2em] flex items-center gap-1 bg-red-900/40 px-2 py-0.5 rounded border border-red-500/20">
                                        0 Tersisa
                                    </div>
                                )}
                            </div>
                            <div className="text-5xl font-black text-white tracking-tighter mb-4">Rp {Number(card.price).toLocaleString('id-ID')}</div>
                            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                                Kartu ini dijual dalam kondisi sesuai foto/deskripsi. Pastikan untuk melindungi koleksi Anda dengan *Toploader* atau *Sleeve* pelindung setelah diterima.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mb-10">
                        {card.stock > 0 ? (
                            <button 
                                onClick={() => router.post('/cart', { card_id: card.id, quantity: 1 })}
                                className="flex-1 py-5 md:py-6 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black rounded-full shadow-[0_10px_30px_rgba(245,158,11,0.3)] hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-widest flex items-center justify-center gap-3">
                                <span className="material-symbols-outlined">shopping_cart</span>
                                Masukkan Ke Keranjang
                            </button>
                        ) : (
                            <button disabled className="flex-1 py-5 md:py-6 bg-surface-container-high text-outline font-black rounded-full text-sm uppercase tracking-widest flex items-center justify-center gap-3 cursor-not-allowed border border-white/5 opacity-80">
                                <span className="material-symbols-outlined text-red-500">block</span>
                                Habis Terjual
                            </button>
                        )}
                        <button 
                            onClick={() => toast.info('Fitur Wishlist akan segera hadir!')}
                            className="w-full sm:w-20 h-16 sm:h-auto bg-white/[0.02] border border-white/10 rounded-full text-slate-400 flex items-center justify-center hover:bg-white/10 hover:text-red-400 hover:border-red-400/50 transition-all active:scale-95 group">
                            <span className="material-symbols-outlined group-hover:scale-125 transition-transform">favorite</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 border border-white/5 rounded-2xl bg-[#0a0d13] cursor-pointer hover:bg-white/5 transition-all group">
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Penjual</div>
                            <div className="text-white font-bold flex items-center gap-2 text-sm">
                                Kolektor Rahasia
                                <span className="material-symbols-outlined text-amber-400 text-[14px]">verified</span>
                            </div>
                        </div>
                        <div className="p-5 border border-white/5 rounded-2xl bg-[#0a0d13] cursor-pointer hover:bg-white/5 transition-all">
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Pengiriman</div>
                            <div className="text-white font-bold flex items-center gap-2 text-sm">
                                <span className="material-symbols-outlined text-[16px] text-emerald-400">local_shipping</span>
                                Dikirim Aman
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Similar Cards Section */}
            <div className="border-t border-white/5 pt-16 mb-20">
                <div className="flex items-center gap-3 mb-10">
                    <span className="material-symbols-outlined text-amber-500 text-3xl">auto_awesome</span>
                    <h3 className="text-3xl font-black text-white tracking-tighter uppercase font-serif italic">Incaran Sejenis.</h3>
                </div>
                
                {similarCards && similarCards.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {similarCards.map((item: any) => (
                            <Link 
                                key={item.id} 
                                href={`/buyer/product/${item.id}`} 
                                className="bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden hover:shadow-[0_20px_40px_rgba(245,158,11,0.1)] hover:border-amber-500/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col"
                            >
                                <div className="relative aspect-[3/4] bg-gradient-to-b from-[#0a0d13] to-[#05070a] flex items-center justify-center p-6 border-b border-white/5">
                                    <div className="absolute inset-0 bg-amber-500/20 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    {item.image_url ? (
                                        <img src={item.image_url} alt={item.name} className="w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] group-hover:scale-110 group-hover:rotate-[-2deg] transition-transform duration-500 relative z-10" />
                                    ) : (
                                        <span className="material-symbols-outlined text-5xl text-slate-600 relative z-10">style</span>
                                    )}
                                </div>
                                <div className="p-6 bg-gradient-to-b from-white/[0.02] to-transparent flex flex-col flex-grow">
                                    <h4 className="font-black text-white group-hover:text-amber-400 transition-colors leading-tight mb-2">{item.name}</h4>
                                    <div className="mt-auto pt-4 border-t border-white/5">
                                        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Harga Beli</div>
                                        <div className="text-xl font-black text-white group-hover:text-amber-400 transition-colors">Rp {Number(item.price).toLocaleString('id-ID')}</div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white/[0.01] rounded-[2rem] border border-white/5 border-dashed">
                        <span className="material-symbols-outlined text-4xl text-slate-600 mb-3">inventory_2</span>
                        <div className="text-slate-500 font-bold tracking-widest uppercase text-xs">Belum ada kartu lain di franchise ini</div>
                    </div>
                )}
            </div>
        </CollectorLayout>
    );
}
