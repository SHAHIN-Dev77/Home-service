import mongoose, { Schema, Model, models } from 'mongoose';

const UserSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: 60,
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
    },
    phone: {
        type: String,
        required: [true, 'Please provide a phone number'],
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        select: false, // Do not return password by default
    },
    role: {
        type: String,
        enum: ['CUSTOMER', 'PROVIDER', 'ADMIN'],
        default: 'CUSTOMER',
    },
    status: {
        type: String,
        enum: ['PENDING', 'APPROVED', 'BLOCKED'],
        default: 'PENDING',
    },
    balance: {
        type: Number,
        default: 0,
    },
    expertise: {
        type: [String], // Array of service categories for providers
        default: [],
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
}, { timestamps: true });

// Prevent recompilation of model in development
const User: Model<any> = models.User || mongoose.model('User', UserSchema);

export default User;
