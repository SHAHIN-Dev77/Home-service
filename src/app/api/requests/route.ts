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
        // Allow providers to see list. Customers maybe see their own?
        // For now, let's allow generic access but filter fields based on role if needed.
        // MVP: Providers see all OPEN requests.

        await dbConnect();

        const { searchParams } = new URL(req.url);
        const mode = searchParams.get('mode'); // 'my-requests' or default 'marketplace'

        if (mode === 'my-requests') {
            if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
            const requests = await ServiceRequest.find({ createdBy: (session.user as any).id }).sort({ createdAt: -1 });
            return NextResponse.json(requests);
        }

        // Marketplace logic (for Providers)
        // Exclude Closed?
        const requests = await ServiceRequest.find({ status: 'OPEN' })
            .populate('createdBy', 'name phone') // Maybe hide name until unlocked?
            .sort({ createdAt: -1 });

        // We might want to mask some data here if not unlocking, but for now send basic info.
        // The specifics (phone, full address) might be in description/location? 
        // Usually location is "Dhaka", description is "Need AC fixed". Phone is on User profile?
        // We didn't put phone in User schema yet!

        return NextResponse.json(requests);
    } catch (error: any) {
        return NextResponse.json({ message: 'Error fetching requests', error: error.message }, { status: 500 });
    }
}
