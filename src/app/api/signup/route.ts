import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const { name, email, password, role, expertise, phone } = body;

        // Basic validation
        if (!name || !email || !password || !role || !phone) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Check existing
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { message: 'User already exists' },
                { status: 400 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Initial balance logic (Mock: give 500 for testing if Provider)
        // In production, start with 0.
        const initialBalance = role === 'PROVIDER' ? 500 : 0;

        const user = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            role,
            balance: initialBalance,
            expertise: role === 'PROVIDER' ? expertise : [],
        });

        return NextResponse.json({ message: 'User created successfully', userId: user._id }, { status: 201 });
    } catch (error: any) {
        console.error('Signup error:', error);
        return NextResponse.json({ message: 'Internal Server Error', error: error.message }, { status: 500 });
    }
}
