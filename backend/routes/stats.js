import express from 'express';
import CaseStudy from '../models/CaseStudy.js';
import JobOpening from '../models/JobOpening.js';
import Contact from '../models/Contact.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, adminOnly, async (_req, res) => {
    try {
        const [work, jobs, contacts] = await Promise.all([
            CaseStudy.countDocuments(),
            JobOpening.find({}).lean(),
            Contact.find({}).lean(),
        ]);

        const newContacts = contacts.filter((c) => c.status === 'new').length;
        const activeJobs = jobs.filter((j) => j.active).length;

        const typeCount = contacts.reduce((acc, c) => {
            acc[c.type] = (acc[c.type] || 0) + 1;
            return acc;
        }, {});

        res.json({
            totals: {
                work,
                jobs: jobs.length,
                activeJobs,
                contacts: contacts.length,
                newContacts,
            },
            typeCount,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
