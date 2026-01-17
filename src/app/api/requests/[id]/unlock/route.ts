import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import ServiceRequest from '@/models/ServiceRequest';
import User from '@/models/User';

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> } // Params is a Promise in Next 15
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'PROVIDER') {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        await dbConnect();

        // 1. Check User Balance
        const user = await User.findById((session.user as any).id);
        if (!user || user.balance < 100) {
            return NextResponse.json({ message: 'Insufficient balance. Please recharge via bKash.' }, { status: 402 });
        }

        // 2. Check Request Limits
        const request = await ServiceRequest.findById(id).populate('createdBy', 'name phone');
        if (!request) {
            return NextResponse.json({ message: 'Request not found' }, { status: 404 });
        }

        // Check if already revealed to this user
        const isAlreadyRevealed = request.revealedTo.includes(user._id);
        if (isAlreadyRevealed) {
            return NextResponse.json({ message: 'Already unlocked', request }, { status: 200 });
        }

        if (request.revealedTo.length >= 3) {
            return NextResponse.json({ message: 'This request has already reached the maximum of 3 providers.' }, { status: 403 });
        }

        // 3. Process Transaction (Simulated)
        // Deduct 100
        user.balance -= 100;
        await user.save();

        // Add to revealed
        request.revealedTo.push(user._id);
        await request.save();

        return NextResponse.json({
            message: 'Leads unlocked successfully',
            balance: user.balance,
            customer: request.createdBy
        }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Error unlocking lead', error: error.message }, { status: 500 });
    }
}
