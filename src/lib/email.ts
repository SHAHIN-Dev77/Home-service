import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
    port: parseInt(process.env.SMTP_PORT || '2525'),
    auth: {
        user: process.env.SMTP_USER || 'user',
        pass: process.env.SMTP_PASS || 'pass',
    },
});

export const sendEmail = async (options: { email: string; subject: string; message: string }) => {
    const { email, subject, message } = options;

    if (!process.env.SMTP_HOST) {
        console.log('--- EMAIL MOCK ---');
        console.log(`To: ${email}`);
        console.log(`Subject: ${subject}`);
        console.log(`Message: ${message}`);
        console.log('------------------');
        return;
    }

    await transporter.sendMail({
        from: `"${process.env.FROM_NAME || 'Support'}" <${process.env.FROM_EMAIL || 'noreply@example.com'}>`,
        to: email,
        subject: subject,
        text: message,
        html: message.replace(/\n/g, '<br>'),
    });
};
