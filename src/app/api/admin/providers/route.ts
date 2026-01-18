import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'ADMIN') {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const providers = await User.find({ role: 'PROVIDER' }).sort({ createdAt: -1 });

        return NextResponse.json(providers);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching providers' }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'ADMIN') {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { providerId, status } = await req.json();

        if (!['APPROVED', 'BLOCKED', 'PENDING'].includes(status)) {
            return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
        }

        await dbConnect();
        const provider = await User.findOneAndUpdate(
            { _id: providerId, role: 'PROVIDER' },
            { status },
            { new: true }
        );

        if (!provider) {
            return NextResponse.json({ message: 'Provider not found' }, { status: 404 });
        }

        return NextResponse.json(provider);
    } catch (error) {
        return NextResponse.json({ message: 'Error updating provider status' }, { status: 500 });
    }
}
