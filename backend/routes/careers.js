import express from 'express';
import JobOpening from '../models/JobOpening.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const { team } = req.query;
    const filter = { active: true };
    if (team && team !== 'all') filter.team = team;
    res.json(await JobOpening.find(filter).sort('-createdAt'));
});

router.get('/:slug', async (req, res) => {
    const job = await JobOpening.findOne({ slug: req.params.slug, active: true });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
});

router.post('/', protect, adminOnly, async (req, res) => {
    try {
        const job = await JobOpening.create(req.body);
        res.status(201).json(job);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
    const job = await JobOpening.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) return res.status(404).json({ message: 'Not found' });
    res.json(job);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
    const job = await JobOpening.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
});

export default router;
