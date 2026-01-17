import mongoose, { Schema, Model, models } from 'mongoose';

const ServiceRequestSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        maxlength: 100,
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['AC', 'Tutor', 'Electrical', 'Plumbing', 'Shifting', 'Other'],
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
    },
    location: {
        type: String,
        required: [true, 'Please provide a location'],
    },
    status: {
        type: String,
        enum: ['OPEN', 'CLOSED'],
        default: 'OPEN',
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    revealedTo: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    details: {
        type: Map,
        of: String,
    },
}, { timestamps: true });

// Prevent recompilation
const ServiceRequest: Model<any> = models.ServiceRequest || mongoose.model('ServiceRequest', ServiceRequestSchema);

export default ServiceRequest;
