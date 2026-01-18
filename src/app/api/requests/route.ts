import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import ServiceRequest from '@/models/ServiceRequest';
import User from '@/models/User';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'CUSTOMER') {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();
        const { title, category, description, location, details } = body;

        const newRequest = await ServiceRequest.create({
            title,
            category,
            description,
            location,
            details,
            createdBy: (session.user as any).id,
        });

        return NextResponse.json(newRequest, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ message: 'Error creating request', error: error.message }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        await dbConnect();

        // Check if user is an APPROVED provider if they are trying to access marketplace
        const user = session ? await User.findById((session.user as any).id) : null;
        const isApprovedProvider = user?.role === 'PROVIDER' && user?.status === 'APPROVED';
        const isAdmin = user?.role === 'ADMIN';

        const { searchParams } = new URL(req.url);
        const mode = searchParams.get('mode'); // 'my-requests' or default 'marketplace'

        if (mode === 'my-requests') {
            if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
            const requests = await ServiceRequest.find({ createdBy: (session.user as any).id }).sort({ createdAt: -1 });
            return NextResponse.json(requests);
        }

        // Marketplace logic
        // Only allow APPROVED providers or ADMINs to see the marketplace
        if (!isApprovedProvider && !isAdmin) {
            return NextResponse.json({ message: 'Only approved providers can access the marketplace' }, { status: 403 });
        }

        const requests = await ServiceRequest.find({ status: 'OPEN' })
            .populate('createdBy', 'name phone')
            .sort({ createdAt: -1 });

        return NextResponse.json(requests);
    } catch (error: any) {
        return NextResponse.json({ message: 'Error fetching requests', error: error.message }, { status: 500 });
    }
}
