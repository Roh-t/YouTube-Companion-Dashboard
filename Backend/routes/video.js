import express from 'express';
import { getVideoDetails, updateVideo } from '../utils/youtubeClient.js';
const router = express.Router();


router.get('/:id', async (req, res) => {
    try {
        const video = await getVideoDetails(req.params.id, req.headers['x-user-id']);
        res.json(video);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


router.patch('/:id', async (req, res) => {
    try {
        const updated = await updateVideo(req.params.id, req.body, req.headers['x-user-id']);
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


export default router;