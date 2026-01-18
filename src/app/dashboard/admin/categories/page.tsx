'use client';

import { useState, useEffect } from 'react';
import { Settings, Plus, Edit2, Check, X, DollarSign } from 'lucide-react';

interface Category {
    _id: string;
    name: string;
    leadPrice: number;
    isActive: boolean;
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editPrice, setEditPrice] = useState<number>(0);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [newCategoryPrice, setNewCategoryPrice] = useState(100);
    const [showAddForm, setShowAddForm] = useState(false);

    const fetchCategories = async () => {
        setLoading(true);
        const res = await fetch('/api/admin/categories');
        if (res.ok) {
            setCategories(await res.json());
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleUpdatePrice = async (id: string) => {
        const res = await fetch('/api/admin/categories', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, leadPrice: editPrice })
        });

        if (res.ok) {
            setEditingId(null);
            fetchCategories();
        } else {
            alert('Failed to update price');
        }
    };

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch('/api/admin/categories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: newCategoryName, leadPrice: newCategoryPrice })
        });

        if (res.ok) {
            setShowAddForm(false);
            setNewCategoryName('');
            setNewCategoryPrice(100);
            fetchCategories();
        } else {
            alert('Failed to add category');
        }
    };

    const toggleActive = async (id: string, currentStatus: boolean) => {
        await fetch('/api/admin/categories', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, isActive: !currentStatus })
        });
        fetchCategories();
    };

    if (loading) return <div>Loading categories...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Category & Pricing</h1>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    <Plus className="w-5 h-5" /> Add Category
                </button>
            </div>

            {showAddForm && (
                <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
                    <h3 className="text-lg font-semibold mb-4 text-blue-800">Add New Category</h3>
                    <form onSubmit={handleAddCategory} className="flex flex-wrap gap-4 items-end">
                        <div className="flex-1 min-w-[200px]">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                            <input required type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} placeholder="e.g. Painting" />
                        </div>
                        <div className="w-32">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Lead Price (৳)</label>
                            <input required type="number" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" value={newCategoryPrice} onChange={e => setNewCategoryPrice(Number(e.target.value))} />
                        </div>
                        <div className="flex gap-2">
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 font-bold transition">Create</button>
                            <button type="button" onClick={() => setShowAddForm(false)} className="bg-gray-100 text-gray-600 px-6 py-2.5 rounded-lg hover:bg-gray-200 transition">Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {categories.map((cat) => (
                    <div key={cat._id} className={`bg-white p-6 rounded-xl border ${cat.isActive ? 'border-gray-200 shadow-sm' : 'border-gray-100 opacity-60'} hover:border-blue-200 transition group`}>
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-bold text-lg text-gray-900">{cat.name}</h3>
                            <button onClick={() => toggleActive(cat._id, cat.isActive)} className={`text-xs font-bold px-2 py-1 rounded ${cat.isActive ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                {cat.isActive ? 'ACTIVE' : 'INACTIVE'}
                            </button>
                        </div>

                        <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                            <div className="flex items-center text-blue-700">
                                <DollarSign className="w-4 h-4 mr-1" />
                                {editingId === cat._id ? (
                                    <input
                                        type="number"
                                        className="w-20 border border-blue-400 rounded px-2 py-1 bg-white outline-none"
                                        value={editPrice}
                                        onChange={(e) => setEditPrice(Number(e.target.value))}
                                        autoFocus
                                    />
                                ) : (
                                    <span className="text-xl font-bold">{cat.leadPrice} <span className="text-xs font-normal">per lead</span></span>
                                )}
                            </div>

                            <div className="flex gap-2">
                                {editingId === cat._id ? (
                                    <>
                                        <button onClick={() => handleUpdatePrice(cat._id)} className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                                            <Check className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => setEditingId(null)} className="p-1.5 bg-gray-200 text-gray-600 rounded hover:bg-gray-300 transition">
                                            <X className="w-4 h-4" />
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => { setEditingId(cat._id); setEditPrice(cat.leadPrice); }}
                                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
