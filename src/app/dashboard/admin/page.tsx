'use client';

import { useState, useEffect } from 'react';
import { Users, ClipboardList, TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

interface Stats {
    totalProviders: number;
    pendingProviders: number;
    totalRequests: number;
    openRequests: number;
}

export default function AdminOverview() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            // In a real app, these would come from a specific dashboard API
            // For now, let's fetch providers and requests to calculate
            const providerRes = await fetch('/api/admin/providers');
            const requestRes = await fetch('/api/requests');

            if (providerRes.ok && requestRes.ok) {
                const providers = await providerRes.json();
                const requests = await requestRes.json();

                setStats({
                    totalProviders: providers.length,
                    pendingProviders: providers.filter((p: any) => p.status === 'PENDING').length,
                    totalRequests: requests.length, // This might be just open ones from /api/requests
                    openRequests: requests.filter((r: any) => r.status === 'OPEN').length,
                });
            }
            setLoading(false);
        };

        fetchStats();
    }, []);

    if (loading) return <div>Loading dashboard...</div>;

    const cards = [
        { name: 'Total Providers', value: stats?.totalProviders, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { name: 'Pending Approvals', value: stats?.pendingProviders, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
        { name: 'Open Requests', value: stats?.openRequests, icon: ClipboardList, color: 'text-green-600', bg: 'bg-green-50' },
        { name: 'Platform Revenue', value: '৳ 0', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {cards.map((card) => (
                    <div key={card.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className={`p-4 rounded-lg ${card.bg}`}>
                            <card.icon className={`w-6 h-6 ${card.color}`} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{card.name}</p>
                            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {stats?.pendingProviders && stats.pendingProviders > 0 ? (
                <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex items-center gap-3">
                    <AlertCircle className="text-orange-600 w-5 h-5 shrink-0" />
                    <p className="text-orange-800 font-medium">
                        There are {stats.pendingProviders} providers waiting for approval.
                        <a href="/dashboard/admin/providers" className="ml-2 underline hover:text-orange-900">Review now</a>
                    </p>
                </div>
            ) : (
                <div className="bg-green-50 border border-green-200 p-4 rounded-xl flex items-center gap-3">
                    <CheckCircle2 className="text-green-600 w-5 h-5 shrink-0" />
                    <p className="text-green-800 font-medium">All provider applications have been processed.</p>
                </div>
            )}
        </div>
    );
}
