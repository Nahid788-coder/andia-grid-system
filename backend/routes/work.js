import express from 'express';
import CaseStudy from '../models/CaseStudy.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const { category, featured } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (featured === 'true') filter.featured = true;
    res.json(await CaseStudy.find(filter).sort('order -year'));
});

router.get('/:slug', async (req, res) => {
    const item = await CaseStudy.findOne({ slug: req.params.slug });
    if (!item) return res.status(404).json({ message: 'Case study not found' });
    res.json(item);
});

router.post('/', protect, adminOnly, async (req, res) => {
    try {
        const item = await CaseStudy.create(req.body);
        res.status(201).json(item);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
    const item = await CaseStudy.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
    const item = await CaseStudy.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
});

export default router;
