import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        slug: { type: String, unique: true, lowercase: true, index: true },
        team: {
            type: String,
            enum: ['design', 'engineering', 'strategy', 'production', 'leadership', 'operations'],
            required: true,
        },
        type: {
            type: String,
            enum: ['full-time', 'part-time', 'contract', 'internship'],
            default: 'full-time',
        },
        location: { type: String, required: true },
        remote: { type: Boolean, default: false },
        description: { type: String, required: true },
        responsibilities: [String],
        requirements: [String],
        salary: String,
        active: { type: Boolean, default: true },
    },
    { timestamps: true }
);

jobSchema.pre('validate', function () {
    if (!this.slug && this.title) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }
});

export default mongoose.model('JobOpening', jobSchema);
