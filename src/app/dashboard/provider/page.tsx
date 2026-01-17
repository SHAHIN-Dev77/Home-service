'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Lock, Unlock, MapPin, DollarSign, CheckCircle, AlertCircle, Phone, Send } from 'lucide-react';

interface Request {
    _id: string;
    title: string;
    category: string;
    description: string;
    location: string;
    status: string;
    createdAt: string;
    revealedTo: string[]; // List of user IDs
    details?: Record<string, string>;
    createdBy: {
        name: string;
        phone?: string;
    } | string; // Populated or ID
}

function renderServiceDetails(details?: Record<string, string>) {
    if (!details) return null;
    return (
        <div className="flex flex-wrap gap-2 mt-3">
            {Object.entries(details).map(([key, value]) => {
                if (!value) return null;
                // Simple formatting for keys
                const label = key.replace(/([A-Z])/g, ' $1').toLowerCase();
                return (
                    <span key={key} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-medium rounded uppercase tracking-tight border border-gray-200">
                        {value}
                    </span>
                );
            })}
        </div>
    );
}

interface UserProfile {
    balance: number;
    name: string;
}

export default function ProviderDashboard() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [requests, setRequests] = useState<Request[]>([]);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'marketplace' | 'myleads'>('marketplace');
    const [unlockingId, setUnlockingId] = useState<string | null>(null);

    // Quotation Modal State
    const [showQuoteModal, setShowQuoteModal] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
    const [quoteAmount, setQuoteAmount] = useState('');
    const [quoteMessage, setQuoteMessage] = useState('');
    const [sendingQuote, setSendingQuote] = useState(false);

    useEffect(() => {
        if (status === 'unauthenticated') router.push('/auth/signin');
        if ((session?.user as any)?.role !== 'PROVIDER') {
            // Handle redirect
        }
    }, [status, session, router]);

    const fetchData = async () => {
        // Fetch Profile
        const profileRes = await fetch('/api/user/profile');
        if (profileRes.ok) setProfile(await profileRes.json());

        // Fetch Requests
        // We fetch all OPEN requests. 
        const reqRes = await fetch('/api/requests');
        if (reqRes.ok) {
            setRequests(await reqRes.json());
        }
        setLoading(false);
    };

    useEffect(() => {
        if (session) fetchData();
    }, [session]);

    const handleUnlock = async (reqId: string) => {
        if (!profile) return;
        if (profile.balance < 100) {
            alert('Insufficient Balance! Please recharge via bKash.');
            return;
        }

        if (!confirm('Unlock this lead for 100 TK?')) return;

        setUnlockingId(reqId);

        // Simulate payment delay?

        const res = await fetch(`/api/requests/${reqId}/unlock`, {
            method: 'POST',
        });

        const data = await res.json();
        setUnlockingId(null);

        if (res.ok) {
            alert('Unlocked successfully! You can now see the details.');
            // Refresh data
            fetchData();
            setActiveTab('myleads');
        } else {
            alert(data.message || 'Failed to unlock');
        }
    };

    const openQuoteModal = (req: Request) => {
        setSelectedRequest(req);
        setQuoteAmount('');
        setQuoteMessage('');
        setShowQuoteModal(true);
    };

    const handleSendQuote = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedRequest) return;

        setSendingQuote(true);
        try {
            const res = await fetch('/api/quotations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    serviceRequestId: selectedRequest._id,
                    amount: Number(quoteAmount),
                    message: quoteMessage,
                }),
            });

            const data = await res.json();
            if (res.ok) {
                alert('Quotation sent successfully!');
                setShowQuoteModal(false);
            } else {
                alert(data.message || 'Failed to send quotation');
            }
        } catch (error) {
            alert('An error occurred');
        } finally {
            setSendingQuote(false);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;

    const myId = (session?.user as any)?.id;

    // Filter logic
    const myLeads = requests.filter(r => r.revealedTo.includes(myId));
    const marketplace = requests.filter(r => !r.revealedTo.includes(myId)); // Show only locked ones in marketplace? Or all? Let's show locked tasks in marketplace.

    const displayedRequests = activeTab === 'marketplace' ? marketplace : myLeads;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Stats */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Provider Dashboard</h1>
                    <p className="text-gray-500">Welcome back, {session?.user?.name}</p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center bg-blue-50 px-6 py-3 rounded-lg border border-blue-100">
                    <DollarSign className="text-blue-600 mr-2" />
                    <div>
                        <span className="text-sm text-gray-600 block">Current Balance</span>
                        <span className="text-2xl font-bold text-blue-700">৳ {profile?.balance || 0}</span>
                    </div>
                    {/* Recharge button could go here */}
                    <button className="ml-6 text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700" onClick={() => alert("To recharge: Send Money to 01700000000 (bKash) and enter TrxID (Simulated)")}>
                        Add Funds
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
                <button
                    onClick={() => setActiveTab('marketplace')}
                    className={`pb-4 px-6 font-medium ${activeTab === 'marketplace' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Marketplace
                </button>
                <button
                    onClick={() => setActiveTab('myleads')}
                    className={`pb-4 px-6 font-medium ${activeTab === 'myleads' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    My Leads ({myLeads.length})
                </button>
            </div>

            {/* List */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayedRequests.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl">
                        No requests found in this section.
                    </div>
                ) : (
                    displayedRequests.map(req => {
                        const isUnlocked = req.revealedTo.includes(myId);
                        const isFull = req.revealedTo.length >= 3;
                        const customer = typeof req.createdBy === 'object' ? req.createdBy : { name: 'Unknown' };

                        return (
                            <div key={req._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition">
                                <div className="p-6 flex-1">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">{req.category}</span>
                                        <span className="text-xs text-gray-400">{new Date(req.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-900 mb-2">{req.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{req.description}</p>

                                    {renderServiceDetails(req.details)}

                                    <div className="flex items-center text-sm text-gray-500 mt-4 mb-2">
                                        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                        {req.location}
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-50 border-t border-gray-100">
                                    {isUnlocked ? (
                                        <div className="w-full">
                                            <div className="flex items-center text-green-600 font-medium mb-2">
                                                <Unlock className="w-4 h-4 mr-2" /> Unlocked
                                            </div>
                                            <div className="text-sm bg-white p-3 rounded border border-gray-200 mb-3">
                                                <div className="flex items-center justify-between mb-1">
                                                    <strong>Contact Details:</strong>
                                                </div>
                                                <p className="text-gray-800"><span className="text-gray-500">Name:</span> {customer.name}</p>
                                                {customer.phone && (
                                                    <p className="text-gray-800 flex items-center mt-1">
                                                        <Phone className="w-3 h-3 mr-1 text-gray-500" />
                                                        <a href={`tel:${customer.phone}`} className="text-blue-600 hover:underline">{customer.phone}</a>
                                                    </p>
                                                )}
                                                {!customer.phone && <p className="text-gray-400 text-xs italic">No phone number provided</p>}
                                            </div>

                                            <button
                                                onClick={() => openQuoteModal(req)}
                                                className="w-full py-2 bg-white border border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 flex items-center justify-center transition"
                                            >
                                                <Send className="w-4 h-4 mr-2" /> Send Quotation
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-2">
                                            <div className="flex justify-between text-xs text-gray-500">
                                                <span>{req.revealedTo.length}/3 Providers</span>
                                                {isFull && <span className="text-red-500 font-medium">Full</span>}
                                            </div>
                                            <button
                                                onClick={() => handleUnlock(req._id)}
                                                disabled={isFull || unlockingId === req._id}
                                                className={`w-full py-2 rounded-lg font-medium flex items-center justify-center transition ${isFull
                                                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                                    : 'bg-blue-600 text-white hover:bg-blue-700'
                                                    }`}
                                            >
                                                {unlockingId === req._id ? 'Unlocking...' : isFull ? 'Limit Reached' : 'Unlock Contact (100 TK)'}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Quotation Modal */}
            {showQuoteModal && selectedRequest && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900">Send Quotation</h3>
                            <p className="text-sm text-gray-500">For {selectedRequest.title}</p>
                        </div>
                        <form onSubmit={handleSendQuote} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (TK)</label>
                                <input
                                    type="number"
                                    required
                                    value={quoteAmount}
                                    onChange={(e) => setQuoteAmount(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                                    placeholder="e.g. 500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                                <textarea
                                    rows={3}
                                    value={quoteMessage}
                                    onChange={(e) => setQuoteMessage(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                                    placeholder="Describe your offer..."
                                />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowQuoteModal(false)}
                                    className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={sendingQuote}
                                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50"
                                >
                                    {sendingQuote ? 'Sending...' : 'Send Quote'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
