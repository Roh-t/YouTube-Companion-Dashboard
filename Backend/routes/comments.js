import express from 'express';
import { getComments, addComment, replyComment, deleteComment } from '../utils/youtubeClient.js';
const router = express.Router();


router.get('/:videoId', async (req, res) => {
try {
const comments = await getComments(req.params.videoId, req.headers['x-user-id']);
res.json(comments);
} catch (err) {
res.status(500).json({ error: err.message });
}
});


router.post('/:videoId', async (req, res) => {
try {
const comment = await addComment(req.params.videoId, req.body, req.headers['x-user-id']);
res.json(comment);
} catch (err) {
res.status(500).json({ error: err.message });
}
});


router.post('/reply/:commentId', async (req, res) => {
try {
const reply = await replyComment(req.params.commentId, req.body, req.headers['x-user-id']);
res.json(reply);
} catch (err) {
res.status(500).json({ error: err.message });
}
});


router.delete('/:commentId', async (req, res) => {
try {
await deleteComment(req.params.commentId, req.headers['x-user-id']);
res.json({ message: 'Deleted successfully' });
} catch (err) {
res.status(500).json({ error: err.message });
}
});


export default router;