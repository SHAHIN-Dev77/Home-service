'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { PlusCircle, Clock, MapPin, MessageSquare, DollarSign } from 'lucide-react';

interface Request {
    _id: string;
    title: string;
    category: string;
    status: string;
    createdAt: string;
    details?: Record<string, string>;
}

function renderServiceDetails(details?: Record<string, string>) {
    if (!details) return null;
    return (
        <div className="flex flex-wrap gap-2 mt-2">
            {Object.entries(details).map(([key, value]) => {
                if (!value) return null;
                return (
                    <span key={key} className="px-2 py-0.5 bg-gray-50 text-gray-500 text-[10px] font-medium rounded border border-gray-100 uppercase tracking-tighter">
                        {value}
                    </span>
                );
            })}
        </div>
    );
}

interface Quotation {
    _id: string;
    amount: number;
    message: string;
    status: string;
    createdAt: string;
    provider: {
        name: string;
        email: string;
        phone?: string;
    };
    serviceRequest: {
        title: string;
    };
}

const CATEGORY_QUESTIONS: Record<string, { id: string, label: string, options: string[] }[]> = {
    'AC': [
        { id: 'serviceType', label: '1️⃣ Type of AC Service', options: ['New AC Installation', 'AC Servicing', 'AC Repair', 'Gas Refill', 'AC Uninstall'] },
        { id: 'acType', label: '2️⃣ AC Type', options: ['Split AC', 'Window AC', 'Cassette AC'] },
        { id: 'buildingType', label: '3️⃣ Building Type', options: ['Residential House', 'Apartment', 'Office', 'Shop / Commercial'] },
        { id: 'totalFloors', label: '4️⃣ Total Number of Floors in Building', options: ['1 Floor', '2 Floors', '3–5 Floors', '6–10 Floors', '10+ Floors'] },
        { id: 'targetFloor', label: '5️⃣ Which Floor Is the Service Needed?', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor or Above'] },
        { id: 'outdoorLocation', label: '6️⃣ AC Outdoor Unit Location', options: ['Inside Balcony', 'Outside Wall', 'Roof Top', 'Not Sure'] },
        { id: 'liftAvailable', label: '7️⃣ Lift Available?', options: ['Yes', 'No'] },
    ],
    'Electrical': [
        { id: 'workType', label: '1️⃣ Type of Electrical Work', options: ['New Wiring', 'Switch / Socket Repair', 'Fan Installation', 'Light Installation', 'DB / MCB Problem', 'Short Circuit Issue'] },
        { id: 'propertyType', label: '2️⃣ Property Type', options: ['House', 'Apartment', 'Office', 'Shop'] },
        { id: 'workLocation', label: '3️⃣ Work Location', options: ['Inside Room', 'Outside Area', 'Whole House'] },
        { id: 'urgency', label: '4️⃣ Urgency Level', options: ['Normal', 'Urgent (Today)', 'Emergency'] },
    ],
    'Plumbing': [
        { id: 'problemType', label: '1️⃣ Plumbing Problem Type', options: ['Water Leakage', 'Pipe Installation', 'Basin / Sink Repair', 'Toilet Commode Repair', 'Water Tank Issue', 'Blockage / Choking'] },
        { id: 'workArea', label: '2️⃣ Area of Work', options: ['Bathroom', 'Kitchen', 'Roof', 'Outside Drain Line'] },
        { id: 'floor', label: '3️⃣ Building Floor', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor or Above'] },
        { id: 'waterSupply', label: '4️⃣ Water Supply Type', options: ['WASA', 'Submersible Pump', 'Overhead Tank'] },
    ],
    'Shifting': [
        { id: 'shiftingType', label: '1️⃣ Shifting Type', options: ['Home Shifting', 'Office Shifting', 'Single Room Shifting'] },
        { id: 'fromFloor', label: '2️⃣ From Location Floor', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor or Above'] },
        { id: 'toFloor', label: '3️⃣ To Location Floor', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor or Above'] },
        { id: 'liftAvailable', label: '4️⃣ Lift Available?', options: ['Yes (Both Places)', 'Yes (One Place)', 'No'] },
        { id: 'items', label: '5️⃣ Items to Shift', options: ['Few Items', 'Medium (1–2 Rooms)', 'Full House'] },
    ]
};

const COMMON_QUESTIONS = [
    { id: 'preferredTime', label: 'Preferred Service Time', options: ['Morning (9am–12pm)', 'Afternoon (12pm–4pm)', 'Evening (4pm–8pm)'] }
];

export default function CustomerDashboard() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [requests, setRequests] = useState<Request[]>([]);
    const [quotations, setQuotations] = useState<Quotation[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        category: 'AC',
        description: '',
        location: '',
        details: {} as Record<string, string>,
    });

    useEffect(() => {
        if (status === 'unauthenticated') router.push('/auth/signin');
    }, [status, router]);

    const fetchData = async () => {
        // Fetch Requests
        const reqRes = await fetch('/api/requests?mode=my-requests');
        if (reqRes.ok) {
            setRequests(await reqRes.json());
        }

        // Fetch Quotations
        const quoteRes = await fetch('/api/quotations');
        if (quoteRes.ok) {
            setQuotations(await quoteRes.json());
        }

        setLoading(false);
    };

    useEffect(() => {
        if (session) fetchData();
    }, [session]);

    const updateDetail = (id: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            details: { ...prev.details, [id]: value }
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch('/api/requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });

        if (res.ok) {
            setShowForm(false);
            setFormData({ title: '', category: 'AC', description: '', location: '', details: {} });
            fetchData();
        } else {
            alert('Failed to create request');
        }
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">My Requests</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Post New Request
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-blue-100">
                    <h3 className="text-lg font-semibold mb-4 text-blue-800">New Service Request</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Category</label>
                                <select className="w-full mt-1 border-gray-300 rounded-lg shadow-sm p-3 border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
                                    value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value, details: {} })}>
                                    {['AC', 'Electrical', 'Plumbing', 'Shifting', 'Tutor', 'Other'].map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Title / Brief Goal</label>
                                <input required type="text" className="w-full mt-1 border-gray-300 rounded-lg shadow-sm p-3 border focus:ring-2 focus:ring-blue-500"
                                    value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Fix leaking AC, New Wiring for Office" />
                            </div>
                        </div>

                        {/* Category Specific Questions */}
                        {CATEGORY_QUESTIONS[formData.category] && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                {CATEGORY_QUESTIONS[formData.category].map(q => (
                                    <div key={q.id}>
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{q.label}</label>
                                        <select
                                            required
                                            className="w-full border-gray-300 rounded-md shadow-sm p-2 border bg-white focus:ring-1 focus:ring-blue-500 outline-none"
                                            value={formData.details[q.id] || ''}
                                            onChange={e => updateDetail(q.id, e.target.value)}
                                        >
                                            <option value="">Select Option</option>
                                            {q.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Common Questions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Service Location (Area / Thana / City)</label>
                                <input required type="text" className="w-full mt-1 border-gray-300 rounded-lg shadow-sm p-3 border"
                                    value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="e.g. Uttara, Sector 10, Dhaka" />
                            </div>
                            {COMMON_QUESTIONS.map(q => (
                                <div key={q.id}>
                                    <label className="block text-sm font-medium text-gray-700">{q.label}</label>
                                    <select
                                        required
                                        className="w-full mt-1 border-gray-300 rounded-lg shadow-sm p-3 border"
                                        value={formData.details[q.id] || ''}
                                        onChange={e => updateDetail(q.id, e.target.value)}
                                    >
                                        <option value="">Select Time</option>
                                        {q.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                            ))}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Additional Notes (Optional)</label>
                            <textarea className="w-full mt-1 border-gray-300 rounded-lg shadow-sm p-3 border" rows={3}
                                value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Write any special instructions..."></textarea>
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 text-gray-600 hover:text-gray-800 font-medium">Cancel</button>
                            <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-0.5 font-bold">Post Request</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-4 mb-12">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">My Requests List</h2>
                {requests.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 bg-white rounded-xl shadow-sm">No requests found. Post one to get started!</div>
                ) : (
                    requests.map(req => (
                        <div key={req._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center group hover:shadow-md transition">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">{req.category}</span>
                                    <h3 className="font-semibold text-lg text-gray-800">{req.title}</h3>
                                </div>
                                {renderServiceDetails(req.details)}
                                <div className="flex items-center text-sm text-gray-500 gap-4 mt-2">
                                    <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {new Date(req.createdAt).toLocaleDateString()}</span>
                                    <span className="flex items-center capitalize"><div className={`w-2 h-2 rounded-full mr-2 ${req.status === 'OPEN' ? 'bg-green-500' : 'bg-gray-400'}`}></div>{req.status.toLowerCase()}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Quotations Received</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {quotations.length === 0 ? (
                        <div className="col-span-full text-center py-10 text-gray-500 bg-white rounded-xl shadow-sm">No quotations received yet.</div>
                    ) : (
                        quotations.map(quote => (
                            <div key={quote._id} className="bg-white p-6 rounded-xl shadow-sm border border-orange-100 flex flex-col hover:shadow-md transition">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">For: <span className="font-medium text-gray-700">{quote.serviceRequest?.title || 'Unknown Request'}</span></p>
                                        <h3 className="font-bold text-lg text-gray-900">৳ {quote.amount}</h3>
                                    </div>
                                    <span className="px-2 py-1 bg-orange-50 text-orange-700 text-xs font-semibold rounded-full uppercase">{quote.status}</span>
                                </div>

                                <div className="bg-gray-50 p-3 rounded-lg mb-4 text-sm text-gray-600 italic">
                                    "{quote.message || 'No message provided'}"
                                </div>

                                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                                    <div>
                                        <p className="font-medium text-gray-900">{quote.provider?.name}</p>
                                        <p className="text-gray-500">{quote.provider?.email}</p>
                                        {quote.provider?.phone && <p className="text-blue-600">{quote.provider.phone}</p>}
                                    </div>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-xs">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
