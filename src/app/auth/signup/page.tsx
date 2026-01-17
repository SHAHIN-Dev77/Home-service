'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function SignUpContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const defaultRole = searchParams.get('role')?.toUpperCase() === 'PROVIDER' ? 'PROVIDER' : 'CUSTOMER';

    const [data, setData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        role: defaultRole,
        // Add expertise selection if necessary for providers? simpler for now.
        expertise: [] as string[],
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                // Redirect to login
                router.push('/auth/signin');
            } else {
                const json = await res.json();
                setError(json.message || 'Something went wrong');
            }
        } catch (err) {
            setError('Failed to register');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Create Account
                    </h2>
                    <p className="text-center text-gray-500 mt-2">
                        Join as a {data.role === 'CUSTOMER' ? 'Customer' : 'Service Provider'}
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && <div className="text-red-500 text-sm text-center">{error}</div>}

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Account Type</label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                            <button
                                type="button"
                                onClick={() => setData({ ...data, role: 'CUSTOMER' })}
                                className={`flex-1 py-2 text-sm font-medium rounded-l-md border ${data.role === 'CUSTOMER' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                            >
                                Customer
                            </button>
                            <button
                                type="button"
                                onClick={() => setData({ ...data, role: 'PROVIDER' })}
                                className={`flex-1 py-2 text-sm font-medium rounded-r-md border ${data.role === 'PROVIDER' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                            >
                                Provider
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                required
                                type="text"
                                className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={data.name}
                                onChange={(e) => setData({ ...data, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email address</label>
                            <input
                                required
                                type="email"
                                className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={data.email}
                                onChange={(e) => setData({ ...data, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                required
                                type="tel"
                                className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={data.phone}
                                onChange={(e) => setData({ ...data, phone: e.target.value })}
                                placeholder="01XXXXXXXXX"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                required
                                type="password"
                                className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={data.password}
                                onChange={(e) => setData({ ...data, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                        >
                            {loading ? 'Creating...' : 'Sign Up'}
                        </button>
                    </div>
                    <div className="text-center text-sm">
                        Already have an account? <Link href="/auth/signin" className="text-blue-600 hover:underline">Sign in</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function SignUp() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SignUpContent />
        </Suspense>
    )
}
