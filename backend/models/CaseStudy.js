import mongoose from 'mongoose';

const caseStudySchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        slug: { type: String, unique: true, lowercase: true, index: true },
        client: { type: String, required: true },
        tagline: { type: String, required: true },
        description: { type: String, required: true },
        year: { type: Number, required: true },
        services: [String],
        category: {
            type: String,
            enum: ['branding', 'web', 'product', 'campaign', 'motion', 'film'],
            required: true,
            index: true,
        },
        coverImage: { type: String, required: true },
        accentColor: { type: String, default: '#FAFF00' },
        images: [String],
        deliverables: [String],
        outcome: String,
        awards: [String],
        featured: { type: Boolean, default: false },
        order: { type: Number, default: 0 },
    },
    { timestamps: true }
);

caseStudySchema.pre('validate', function () {
    if (!this.slug && this.title) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }
});

export default mongoose.model('CaseStudy', caseStudySchema);
