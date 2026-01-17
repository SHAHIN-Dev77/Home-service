import mongoose, { Schema, Model, models } from 'mongoose';

const QuotationSchema = new Schema({
    serviceRequest: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ServiceRequest',
        required: true,
    },
    provider: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // The user who created the request
        required: true,
    },
    amount: {
        type: Number,
        required: [true, 'Please provide an amount'],
    },
    message: {
        type: String,
        default: '',
    },
    status: {
        type: String,
        enum: ['PENDING', 'ACCEPTED', 'REJECTED'],
        default: 'PENDING',
    },
}, { timestamps: true });

// Prevent recompilation
const Quotation: Model<any> = models.Quotation || mongoose.model('Quotation', QuotationSchema);

export default Quotation;
