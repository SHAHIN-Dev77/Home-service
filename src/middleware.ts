import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const { pathname } = req.nextUrl;

        // Protect admin routes
        if (pathname.startsWith('/dashboard/admin') && token?.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/dashboard/customer', req.url));
        }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
);

export const config = {
    // Only run middleware on dashboard routes, excluding internal NextAuth routes
    matcher: [
        '/dashboard/:path*',
        '/api/admin/:path*'
    ],
};
