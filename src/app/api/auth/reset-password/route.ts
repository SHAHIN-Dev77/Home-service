import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        const { token, password } = await req.json();

        if (!token || !password) {
            return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
        }

        const resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');

        await dbConnect();

        console.log('--- DEBUG RESET ---');
        console.log('Received Token:', token);
        console.log('Hashed Token:', resetPasswordToken);
        console.log('Current Time:', new Date());

        const user = await User.findOne({
            resetPasswordToken,
        });

        if (user) {
            console.log('User found by token!', user.email);
            console.log('Expire Time in DB:', user.resetPasswordExpire);
            console.log('Current Date:', new Date());
            console.log('Is Expired?', new Date() > user.resetPasswordExpire);

            if (new Date() > user.resetPasswordExpire) {
                console.log('FAIL: Token is expired');
                return NextResponse.json({ message: 'Invalid or expired token' }, { status: 400 });
            }
        } else {
            console.log('FAIL: No user found with this token hash');
            // Debug: look for ANY user with a reset token to see what's in DB
            const anyUser = await User.findOne({ resetPasswordToken: { $exists: true } });
            if (anyUser) {
                console.log('DEBUG: A user with reset token exists:', anyUser.email);
                console.log('Their Hash:', anyUser.resetPasswordToken);
            } else {
                console.log('DEBUG: No users have reset tokens at all.');
            }
            // Return failure
            return NextResponse.json({ message: 'Invalid or expired token' }, { status: 400 });
        }

        // Set new password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return NextResponse.json({ message: 'Password reset successful' }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
