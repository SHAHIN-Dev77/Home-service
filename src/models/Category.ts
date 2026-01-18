import mongoose, { Schema, Model, models } from 'mongoose';

const CategorySchema = new Schema({
    name: {
        type: String,
        required: [true, 'Please provide a category name'],
        unique: true,
    },
    leadPrice: {
        type: Number,
        required: [true, 'Please provide a lead price'],
        default: 100,
    },
    questions: {
        type: [Schema.Types.Mixed], // Dynamic questions array
        default: [],
    },
    isActive: {
        type: Boolean,
        default: true,
    }
}, { timestamps: true });

const Category: Model<any> = models.Category || mongoose.model('Category', CategorySchema);

export default Category;
