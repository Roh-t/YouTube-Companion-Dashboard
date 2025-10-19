import express from 'express';
import Note from '../models/Note.js';
const router = express.Router();


router.post('/', async (req, res) => {
const note = new Note(req.body);
await note.save();
res.json(note);
});


router.get('/', async (req, res) => {
const { search, tag } = req.query;
let query = {};
if (search) query.content = { $regex: search, $options: 'i' };
if (tag) query.tags = tag;
const notes = await Note.find(query);
res.json(notes);
});


router.patch('/:id', async (req, res) => {
const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
res.json(note);
});


router.delete('/:id', async (req, res) => {
await Note.findByIdAndDelete(req.params.id);
res.json({ message: 'Deleted successfully' });
});


export default router;