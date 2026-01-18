import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import ServiceRequest from '@/models/ServiceRequest';
import User from '@/models/User';
import Category from '@/models/Category';

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'PROVIDER') {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        await dbConnect();

        // 1. Check Provider Status
        const user = await User.findById((session.user as any).id);
        if (!user || user.status !== 'APPROVED') {
            return NextResponse.json({ message: 'Your account is pending approval or blocked.' }, { status: 403 });
        }

        // 2. Check Request and Category for Price
        const request = await ServiceRequest.findById(id).populate('createdBy', 'name phone');
        if (!request) {
            return NextResponse.json({ message: 'Request not found' }, { status: 404 });
        }

        // Get Category Lead Price
        const categoryData = await Category.findOne({ name: request.category });
        const leadPrice = categoryData?.leadPrice || 100;

        if (user.balance < leadPrice) {
            return NextResponse.json({ message: `Insufficient balance. This lead costs ৳ ${leadPrice}.` }, { status: 402 });
        }

        // 3. Check Limits
        const isAlreadyRevealed = request.revealedTo.includes(user._id);
        if (isAlreadyRevealed) {
            return NextResponse.json({ message: 'Already unlocked', request }, { status: 200 });
        }

        if (request.revealedTo.length >= 3) {
            return NextResponse.json({ message: 'This request has already reached the maximum of 3 providers.' }, { status: 403 });
        }

        // 4. Process Transaction
        user.balance -= leadPrice;
        await user.save();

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
