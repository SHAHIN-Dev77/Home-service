async function makeAdmin() {
    const email = process.argv[2];

    if (!email) {
        console.error('❌ Error: Please provide an email address.');
        console.log('Usage: npx tsx --env-file=.env.local make-admin.ts <email>');
        process.exit(1);
    }

    if (!process.env.MONGODB_URI) {
        console.error('❌ Error: MONGODB_URI is not defined.');
        console.log('Please run the script with the --env-file flag:');
        console.log(`npx tsx --env-file=.env.local make-admin.ts ${email}`);
        process.exit(1);
    }

    try {
        const dbConnect = (await import('./src/lib/db')).default;
        const User = (await import('./src/models/User')).default;

        await dbConnect();
        const user = await User.findOneAndUpdate(
            { email },
            { role: 'ADMIN' },
            { new: true }
        );

        if (!user) {
            console.error(`❌ User with email ${email} not found.`);
            process.exit(1);
        }

        console.log(`✅ Successfully promoted ${user.name} (${user.email}) to ADMIN.`);
        process.exit(0);
    } catch (error) {
        console.error('❌ Error promoting user:', error);
        process.exit(1);
    }
}

makeAdmin();
