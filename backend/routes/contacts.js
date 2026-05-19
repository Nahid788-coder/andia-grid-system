import express from 'express';
import Contact from '../models/Contact.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const contact = await Contact.create(req.body);
        res.status(201).json(contact);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/', protect, adminOnly, async (req, res) => {
    const { status } = req.query;
    const filter = status ? { status } : {};
    res.json(await Contact.find(filter).sort('-createdAt'));
});

router.put('/:id', protect, adminOnly, async (req, res) => {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!contact) return res.status(404).json({ message: 'Not found' });
    res.json(contact);
});

export default router;
