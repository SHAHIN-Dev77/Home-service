import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { sendEmail } from '@/lib/email';
import crypto from 'crypto';

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ message: 'Please provide an email' }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        // Generate token
        const resetToken = crypto.randomBytes(20).toString('hex');

        // Hash token and set to resetPasswordToken field (optional: hash it for security)
        // For simplicity, we'll store it directly but normally you'd hash it
        user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        // Set expire
        user.resetPasswordExpire = new Date(Date.now() + 10 * 60 * 1000); // 10 Minutes

        console.log('--- DEBUG FORGOT PASS ---');
        console.log('Saving token for user:', user.email);
        console.log('Token to save:', user.resetPasswordToken);

        await user.save();

        console.log('User saved successfully');

        // Re-fetch to confirm save
        const savedUser = await User.findById(user._id);
        console.log('Refetched Token:', savedUser.resetPasswordToken);

        const resetUrl = `${process.env.NEXTAUTH_URL}/auth/reset-password/${resetToken}`;

        const message = `
            You have requested a password reset. Please go to this link to reset your password:
            
            ${resetUrl}
            
            This link will expire in 10 minutes.
        `;

        try {
            await sendEmail({
                email: user.email,
                subject: 'Password Reset Request',
                message,
            });

            return NextResponse.json({ message: 'Email sent' }, { status: 200 });
        } catch (error) {
            console.log('--- EMAIL SEND ERROR ---');
            console.error(error);
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();
            console.log('Token cleared due to email error');

            return NextResponse.json({ message: 'Email could not be sent' }, { status: 500 });
        }

    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
