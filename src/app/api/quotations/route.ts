import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Quotation from '@/models/Quotation';
import ServiceRequest from '@/models/ServiceRequest';
import User from '@/models/User';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'PROVIDER') {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { serviceRequestId, amount, message } = await req.json();

        if (!serviceRequestId || !amount) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }

        await dbConnect();

        // Verify that the provider has actually unlocked this request
        const request = await ServiceRequest.findById(serviceRequestId);
        if (!request) {
            return NextResponse.json({ message: 'Request not found' }, { status: 404 });
        }

        const providerId = (session.user as any).id;
        if (!request.revealedTo.includes(providerId)) {
            return NextResponse.json({ message: 'You must unlock this lead before sending a quotation.' }, { status: 403 });
        }

        const quotation = await Quotation.create({
            serviceRequest: serviceRequestId,
            provider: providerId,
            customer: request.createdBy,
            amount,
            message,
        });

        return NextResponse.json({ message: 'Quotation sent successfully', quotation }, { status: 201 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Error sending quotation', error: error.message }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        let query = {};
        const user = session.user as any;

        if (user.role === 'CUSTOMER') {
            query = { customer: user.id };
        } else if (user.role === 'PROVIDER') {
            query = { provider: user.id };
        }

        const quotations = await Quotation.find(query)
            .populate('provider', 'name email phone')
            .populate('serviceRequest', 'title')
            .sort({ createdAt: -1 });

        return NextResponse.json(quotations);

    } catch (error: any) {
        return NextResponse.json({ message: 'Error fetching quotations', error: error.message }, { status: 500 });
    }
}
