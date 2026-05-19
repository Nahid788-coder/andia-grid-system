import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        phone: String,
        company: String,
        type: {
            type: String,
            enum: ['project', 'collaboration', 'press', 'careers', 'general'],
            default: 'project',
        },
        budget: String,
        services: [String],
        message: { type: String, required: true },
        status: {
            type: String,
            enum: ['new', 'reviewed', 'in-progress', 'closed'],
            default: 'new',
        },
    },
    { timestamps: true }
);

export default mongoose.model('Contact', contactSchema);
