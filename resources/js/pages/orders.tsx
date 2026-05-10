import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import TcgLayout from '../layouts/tcg-layout';
import CollectorLayout from '../layouts/collector-layout';

export default function Orders({ orders = [], stats = { pending: 0, processing: 0, shipped: 0, completed: 0 }, layout = 'buyer' }: any) {
    const { props } = usePage();
    const auth: any = props.auth;
    const isAdmin = layout === 'admin';

    // Tentukan layout berdasarkan role
    const Layout = isAdmin ? TcgLayout : CollectorLayout;

    const handleUpdateStatus = (id: number, newStatus: string, currentNotes: string = '') => {
        router.put(`/admin/orders/${id}/status`, { status: newStatus, tracking_notes: currentNotes }, {
            preserveScroll: true,
            onSuccess: () => toast.success('Status pesanan berhasil diupdate!'),
        });
    };

    const handleUpdateNotes = (id: number, currentStatus: string, newNotes: string) => {
        router.put(`/admin/orders/${id}/status`, { status: currentStatus, tracking_notes: newNotes }, {
            preserveScroll: true,
            onSuccess: () => toast.success('Catatan pengiriman berhasil diupdate!'),
        });
    };

    return (
        <Layout>
            <Head title="Orders - TCG ID" />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase italic font-serif">Arsip Pesanan.</h1>
                    <p className="text-slate-500 text-lg">Kelola dan pantau seluruh transaksi {isAdmin ? 'masuk' : 'Anda'}.</p>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Menunggu', value: stats.pending, color: 'text-amber-400', icon: 'schedule', bg: 'bg-amber-500/10' },
                    { label: 'Proses', value: stats.processing, color: 'text-blue-400', icon: 'sync', bg: 'bg-blue-500/10' },
                    { label: 'Kirim', value: stats.shipped, color: 'text-purple-400', icon: 'local_shipping', bg: 'bg-purple-500/10' },
                    { label: 'Selesai', value: stats.completed, color: 'text-green-400', icon: 'check_circle', bg: 'bg-green-500/10' },
                ].map((stat, i) => (
                    <div key={i} className={`p-4 rounded-3xl border border-white/5 flex flex-col justify-between h-32 relative overflow-hidden group`}>
                        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all`}>
                            <span className="material-symbols-outlined text-4xl">{stat.icon}</span>
                        </div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</p>
                        <h3 className={`text-3xl font-black ${stat.color}`}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Table Container */}
            <div className="bg-[#1a2228] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center bg-white/2 gap-4">
                    <h3 className="font-black text-white uppercase text-xs tracking-[0.2em] italic">Daftar Transaksi</h3>
                </div>
                
                {orders && orders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 text-slate-500 text-[10px] uppercase tracking-widest leading-none">
                                    <th className="p-8 font-black">Transaksi</th>
                                    <th className="p-8 font-black">Informasi Pengiriman</th>
                                    <th className="p-8 font-black">Item & Harga</th>
                                    <th className="p-8 font-black">Status</th>
                                    <th className="p-8 font-black text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order: any) => (
                                    <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-all group">
                                        <td className="p-8">
                                            <div className="text-[#00e5ff] font-black text-base italic leading-tight">#{order.id.toString().padStart(6, '0')}</div>
                                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tight mt-1">{new Date(order.created_at).toLocaleDateString('id-ID')}</div>
                                        </td>
                                        <td className="p-8 max-w-xs">
                                            <div className="flex flex-col gap-2">
                                                <div className="text-xs font-bold text-white flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-slate-500 text-sm">person</span>
                                                    {isAdmin ? order.user?.name : 'Saya'}
                                                </div>
                                                <div className="text-[10px] text-slate-400 font-medium leading-relaxed bg-black/20 p-2 rounded-lg border border-white/5">
                                                    <span className="text-[#00e5ff] font-black mr-1 uppercase">ALAMAT:</span>
                                                    {order.shipping_address || 'Belum Ada Alamat'}
                                                </div>
                                                
                                                {/* Kolom Keterangan Pengiriman */}
                                                <div className="text-[10px] mt-2 border-t border-white/5 pt-2">
                                                    <span className="text-amber-500 font-black mr-1 uppercase flex items-center gap-1 mb-1">
                                                        <span className="material-symbols-outlined text-[10px]">local_shipping</span>
                                                        TRACKING:
                                                    </span>
                                                    {isAdmin ? (
                                                        <div className="flex gap-2 w-full mt-1">
                                                            <input 
                                                                type="text" 
                                                                placeholder="Tambahkan update resi/pengiriman..." 
                                                                defaultValue={order.tracking_notes || ''}
                                                                className="flex-1 bg-black/40 border border-white/10 rounded px-2 py-1 text-white text-[10px] focus:ring-1 focus:ring-amber-500"
                                                                onBlur={(e) => {
                                                                    if(e.target.value !== (order.tracking_notes || '')) {
                                                                        handleUpdateNotes(order.id, order.status, e.target.value);
                                                                    }
                                                                }}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter') {
                                                                        e.currentTarget.blur();
                                                                    }
                                                                }}
                                                            />
                                                        </div>
                                                    ) : (
                                                        <span className="text-slate-300 bg-white/5 px-2 py-1 rounded inline-block w-full">
                                                            {order.tracking_notes || <span className="opacity-50 italic">Menunggu update pengiriman dari penjual...</span>}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-8">
                                            <div className="flex flex-col gap-2">
                                                {order.items?.map((item: any) => (
                                                    <div key={item.id} className="text-xs font-bold text-white flex items-center gap-2">
                                                        <div className="w-6 h-6 bg-amber-500/10 rounded flex items-center justify-center text-amber-500">
                                                            <span className="material-symbols-outlined text-xs">style</span>
                                                        </div>
                                                        {item.card?.name} <span className="text-[10px] text-slate-500">x{item.quantity}</span>
                                                    </div>
                                                ))}
                                                <div className="text-sm font-black text-[#00e5ff] mt-2">Rp {Number(order.total_price).toLocaleString('id-ID')}</div>
                                            </div>
                                        </td>
                                        <td className="p-8">
                                            {isAdmin ? (
                                                <select 
                                                    value={order.status}
                                                    onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                                    className="bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-black uppercase tracking-widest text-[#00e5ff] focus:ring-0 cursor-pointer hover:bg-black/60 transition-all outline-none"
                                                >
                                                    <option value="pending">Menunggu</option>
                                                    <option value="processing">Proses</option>
                                                    <option value="shipped">Dikirim</option>
                                                    <option value="completed">Selesai</option>
                                                    <option value="cancelled">Dibatalkan</option>
                                                </select>
                                            ) : (
                                                <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                                                    order.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                                    order.status === 'processing' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                    order.status === 'shipped' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                                                    order.status === 'cancelled' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                    'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                                }`}>
                                                    {order.status}
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-8 text-right">
                                            <div className="flex justify-end gap-2">
                                                {!isAdmin && order.status === 'pending' && order.snap_token && (
                                                    <button 
                                                        onClick={() => {
                                                            // @ts-ignore
                                                            if (typeof window.snap === 'undefined') {
                                                                toast.error('Payment gateway belum dimuat. Refresh halaman dan coba lagi.');
                                                                return;
                                                            }
                                                            // @ts-ignore
                                                            window.snap.pay(order.snap_token, {
                                                                onSuccess: () => router.visit('/orders'),
                                                                onPending: () => router.visit('/orders'),
                                                                onError: () => router.visit('/orders'),
                                                                onClose: () => router.visit('/orders'),
                                                            });
                                                        }}
                                                        className="px-4 py-2 bg-amber-500 text-[#0c141b] rounded-xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2"
                                                    >
                                                        <span className="material-symbols-outlined text-xs">payments</span>
                                                        Bayar
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-32 flex flex-col items-center justify-center text-slate-500">
                        <div className="w-24 h-24 bg-[#00e5ff]/5 rounded-full flex items-center justify-center mb-6">
                            <span className="material-symbols-outlined text-6xl text-[#00e5ff] opacity-40">shopping_cart</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Belum Ada Pesanan</h3>
                        <p className="text-sm text-center max-w-md opacity-60 px-6">
                            {isAdmin 
                                ? "Pesanan dari pembeli akan muncul di sini setelah mereka melakukan pembelian kartu dari Marketplace Anda."
                                : "Riwayat pembelian kartu Anda akan ditampilkan di sini. Mulai belanja di Marketplace!"}
                        </p>
                        {!isAdmin && (
                            <Link href="/buyer/marketplace" className="mt-8 px-6 py-3 bg-[#00e5ff] text-[#0c141b] font-black rounded-xl text-xs uppercase tracking-widest hover:brightness-110 transition-all">
                                Mulai Belanja
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </Layout>
    );
}
