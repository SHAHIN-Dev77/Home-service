'use client';

import { useState, useEffect } from 'react';
import { Users, UserCheck, UserX, UserPlus, Clock } from 'lucide-react';

interface Provider {
    _id: string;
    name: string;
    email: string;
    phone: string;
    status: 'PENDING' | 'APPROVED' | 'BLOCKED';
    balance: number;
    createdAt: string;
}

export default function ProvidersPage() {
    const [providers, setProviders] = useState<Provider[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');

    const fetchProviders = async () => {
        setLoading(true);
        const res = await fetch('/api/admin/providers');
        if (res.ok) {
            setProviders(await res.json());
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchProviders();
    }, []);

    const updateStatus = async (providerId: string, status: string) => {
        const res = await fetch('/api/admin/providers', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ providerId, status })
        });

        if (res.ok) {
            fetchProviders();
        } else {
            alert('Failed to update status');
        }
    };

    const filteredProviders = providers.filter(p => filter === 'ALL' || p.status === filter);

    if (loading) return <div>Loading providers...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Provider Management</h1>
                <div className="flex gap-2">
                    {['ALL', 'PENDING', 'APPROVED', 'BLOCKED'].map((s) => (
                        <button
                            key={s}
                            onClick={() => setFilter(s)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${filter === s ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Provider</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Balance</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {filteredProviders.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-10 text-center text-gray-500">No providers found.</td>
                            </tr>
                        ) : (
                            filteredProviders.map((provider) => (
                                <tr key={provider._id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{provider.name}</div>
                                        <div className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                                            <Clock className="w-3 h-3" /> {new Date(provider.createdAt).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        <div>{provider.email}</div>
                                        <div className="text-blue-600">{provider.phone}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${provider.status === 'APPROVED' ? 'bg-green-100 text-green-700' : provider.status === 'BLOCKED' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {provider.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-gray-900">
                                        ৳ {provider.balance}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            {provider.status !== 'APPROVED' && (
                                                <button onClick={() => updateStatus(provider._id, 'APPROVED')} className="p-2 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg transition" title="Approve">
                                                    <UserCheck className="w-5 h-5" />
                                                </button>
                                            )}
                                            {provider.status !== 'BLOCKED' && (
                                                <button onClick={() => updateStatus(provider._id, 'BLOCKED')} className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition" title="Block">
                                                    <UserX className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
