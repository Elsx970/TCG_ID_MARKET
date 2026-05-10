import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import TcgLayout from '../layouts/tcg-layout';

export default function Inventory({ cards }: any) {
    const [showForm, setShowForm] = useState(false);
    const [editCardId, setEditCardId] = useState<number | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    
    const { data, setData, post, processing, reset, errors } = useForm<{
        name: string;
        game_type: string;
        set_name: string;
        rarity: string;
        condition: string;
        price: string;
        stock: string;
        image: File | null;
    }>({
        name: '',
        game_type: 'Pokémon TCG',
        set_name: '',
        rarity: '',
        condition: 'NM',
        price: '',
        stock: '1',
        image: null,
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleEdit = (card: any) => {
        setEditCardId(card.id);
        setData({
            name: card.name,
            game_type: card.game_type || 'Pokémon TCG',
            set_name: card.set_name || '',
            rarity: card.rarity || '',
            condition: card.condition || 'NM',
            price: card.price?.toString() || '',
            stock: card.stock?.toString() || '1',
            image: null,
        });
        setImagePreview(card.image_url || null);
        setShowForm(true);
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Yakin ingin menghapus kartu ini secara MANTAP dan PERMANEN?')) {
            router.delete(`/admin/cards/${id}`);
        }
    };

    const handleCancel = () => {
        reset();
        setImagePreview(null);
        setEditCardId(null);
        setShowForm(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const routePath = editCardId ? `/admin/cards/${editCardId}` : '/admin/cards';
        
        post(routePath, {
            forceFormData: true,
            onSuccess: () => {
                handleCancel();
            }
        });
    };

    return (
        <TcgLayout>
            <Head title="Inventory - TCG ID" />
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Manajemen Inventori</h1>
                    <p className="text-outline text-lg">Kelola aset kartu Anda dengan presisi. Update stok dan sesuaikan harga pasar.</p>
                </div>
                <div className="flex gap-4">
                    <button 
                        onClick={() => showForm ? handleCancel() : setShowForm(true)}
                        className={`px-6 py-3 rounded-xl font-bold shadow-xl flex items-center gap-2 transition-all ${showForm ? 'bg-surface-container text-outline hover:text-on-surface' : 'bg-gradient-to-r from-[#c3f5ff] to-[#00e5ff] text-on-primary shadow-cyan-900/20'}`}
                    >
                        <span className="material-symbols-outlined text-sm">{showForm ? 'close' : 'add'}</span>
                        {showForm ? 'Batal Form' : 'Tambah Kartu Manual'}
                    </button>
                </div>
            </div>

            {/* Form Tambah/Edit Kartu */}
            {showForm && (
                <div className="bg-surface-container rounded-xl p-6 mb-8 border border-primary/20 shadow-[0_0_20px_rgba(0,229,255,0.1)]">
                    <h3 className="text-xl font-bold text-on-surface mb-6">{editCardId ? 'Sunting Data Kartu' : 'Tambah Kartu Baru'}</h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Nama Kartu</label>
                            <input 
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface focus:ring-1 focus:ring-primary-container"
                                required
                            />
                            {errors.name && <p className="text-error text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Game Type</label>
                            <select 
                                value={data.game_type}
                                onChange={e => setData('game_type', e.target.value)}
                                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface focus:ring-1 focus:ring-primary-container"
                            >
                                <option>Pokémon TCG</option>
                                <option>Yu-Gi-Oh!</option>
                                <option>Magic: The Gathering</option>
                                <option>One Piece TCG</option>
                                <option>Digimon TCG</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Kondisi</label>
                            <select 
                                value={data.condition}
                                onChange={e => setData('condition', e.target.value)}
                                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface focus:ring-1 focus:ring-primary-container"
                            >
                                <option>GEM MINT 10</option>
                                <option>MINT</option>
                                <option>NM</option>
                                <option>LP</option>
                                <option>HP</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Set / Seri</label>
                            <input 
                                type="text"
                                value={data.set_name}
                                onChange={e => setData('set_name', e.target.value)}
                                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface focus:ring-1 focus:ring-primary-container"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Rarity</label>
                            <input 
                                type="text"
                                value={data.rarity}
                                onChange={e => setData('rarity', e.target.value)}
                                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface focus:ring-1 focus:ring-primary-container"
                            />
                        </div>
                        
                        {/* Harga & Stok Row */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Harga (Rp)</label>
                                <input 
                                    type="number"
                                    value={data.price}
                                    onChange={e => setData('price', e.target.value)}
                                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface focus:ring-1 focus:ring-primary-container"
                                    required
                                />
                                {errors.price && <p className="text-error text-xs mt-1">{errors.price}</p>}
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Jml Stok</label>
                                <input 
                                    type="number"
                                    min="0"
                                    value={data.stock}
                                    onChange={e => setData('stock', e.target.value)}
                                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface focus:ring-1 focus:ring-primary-container"
                                    required
                                />
                                {errors.stock && <p className="text-error text-xs mt-1">{errors.stock}</p>}
                            </div>
                        </div>

                        <div className="md:col-span-2 lg:col-span-3 border-t border-outline-variant/30 pt-6">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Foto / Scan Kartu Fisik {editCardId && '(Bypass biarkan kosong jika tidak ingin ganti)'}</label>
                            <div className="flex items-start gap-6">
                                <label className="flex-1 cursor-pointer">
                                    <div className="w-full border-2 border-dashed border-outline-variant rounded-xl p-6 flex flex-col items-center justify-center hover:border-[#00e5ff]/50 hover:bg-[#00e5ff]/5 transition-all">
                                        <span className="material-symbols-outlined text-3xl text-slate-500 mb-2">add_photo_alternate</span>
                                        <span className="text-sm font-semibold text-slate-400">Klik untuk upload foto baru</span>
                                        <span className="text-[10px] text-slate-500 mt-1">JPG, PNG, WEBP (Maks 2MB).</span>
                                    </div>
                                    <input 
                                        type="file" 
                                        className="hidden" 
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                </label>
                                {imagePreview && (
                                    <div className="relative w-32 h-44 rounded-xl overflow-hidden border-2 border-[#00e5ff]/30 shadow-lg">
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        <button 
                                            type="button" 
                                            onClick={() => { setData('image', null); setImagePreview(null); }}
                                            className="absolute top-1 right-1 w-6 h-6 bg-red-500/80 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-sm">close</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                            {errors.image && <p className="text-red-400 text-xs mt-1">{errors.image}</p>}
                        </div>
                        <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-3 mt-4">
                            <button 
                                type="button" 
                                onClick={handleCancel}
                                className="px-6 py-3 border border-outline-variant text-on-surface font-bold rounded-lg hover:bg-surface-container transition-all"
                            >
                                Batal
                            </button>
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="px-8 py-3 bg-primary-container text-on-primary-container font-black rounded-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
                            >
                                {processing && <span className="material-symbols-outlined animate-spin text-sm">refresh</span>}
                                {editCardId ? 'Simpan Perubahan' : 'Tambahkan Kartu'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Inventory Table */}
            <div className="bg-surface-container-low rounded-xl border border-white/5 overflow-hidden">
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-surface-container-high/50 border-b border-white/5">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-outline uppercase tracking-widest">Kartu & Set</th>
                                <th className="px-6 py-4 text-[10px] font-black text-outline uppercase tracking-widest">Game / Rarity</th>
                                <th className="px-6 py-4 text-[10px] font-black text-outline uppercase tracking-widest">Kondisi</th>
                                <th className="px-6 py-4 text-[10px] font-black text-outline uppercase tracking-widest">Harga</th>
                                <th className="px-6 py-4 text-[10px] font-black text-outline uppercase tracking-widest text-center">Stok</th>
                                <th className="px-6 py-4 text-[10px] font-black text-outline uppercase tracking-widest text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {cards && cards.length > 0 ? cards.map((item: any) => (
                                <tr key={item.id} className="hover:bg-surface-container-high transition-colors group">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-16 rounded bg-surface-container-highest overflow-hidden flex items-center justify-center shrink-0">
                                                {item.image_url ? (
                                                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="material-symbols-outlined text-slate-500">style</span>
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-bold text-on-surface leading-tight mb-1">{item.name}</div>
                                                <div className="text-[10px] text-outline uppercase tracking-wider">{item.set_name || '-'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col gap-1.5 items-start">
                                            <span className="px-2.5 py-0.5 rounded-full bg-slate-500/20 text-slate-300 text-[9px] font-bold uppercase">{item.game_type}</span>
                                            {item.rarity && <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] font-black uppercase tracking-widest">{item.rarity}</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-sm font-bold text-outline">
                                        <div className="flex items-center gap-1.5">
                                            {item.condition === 'GEM MINT 10' && <span className="material-symbols-outlined text-[14px] text-amber-400">workspace_premium</span>}
                                            {item.condition}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 font-black text-[#00e5ff]">Rp {Number(item.price).toLocaleString('id-ID')}</td>
                                    <td className="px-6 py-5 text-center">
                                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm ${item.stock > 0 ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                                            {item.stock}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={() => handleEdit(item)}
                                                className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition-colors"
                                                title="Edit Data"
                                            >
                                                <span className="material-symbols-outlined text-sm">edit</span>
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(item.id)}
                                                className="w-10 h-10 rounded-full flex items-center justify-center bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                                                title="Hapus Permanen"
                                            >
                                                <span className="material-symbols-outlined text-sm">delete_forever</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-16 text-center">
                                        <div className="flex flex-col items-center justify-center text-outline">
                                            <span className="material-symbols-outlined text-5xl mb-3 opacity-50">inbox</span>
                                            <span className="text-lg font-bold">Belum ada inventoris kartu</span>
                                            <span className="text-sm mt-1">Tambahkan kartu fisikan Anda dengan menekan tombol tambah di atas.</span>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </TcgLayout>
    );
}
