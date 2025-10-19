import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';

export default function Comments({ videoId, token }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [replyTo, setReplyTo] = useState(null);
    const [replyText, setReplyText] = useState('');

    const fetchComments = async () => {
        const res = await fetch(`${API_BASE_URL}/comments/${videoId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setComments(await res.json());
    };

    useEffect(() => {
        fetchComments();
    }, [videoId, token]);

    const handleAddComment = async () => {
        if (!newComment.trim()) return;
        await fetch(`${API_BASE_URL}/comments/${videoId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: newComment })
        });
        setNewComment('');
        fetchComments();
    };

    const handleReply = async (commentId) => {
        if (!replyText.trim()) return;
        await fetch(`${API_BASE_URL}/comments/reply/${commentId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: replyText })
        });
        setReplyText('');
        setReplyTo(null);
        fetchComments();
    };

    const handleDeleteComment = async (commentId) => {
        await fetch(`${API_BASE_URL}/comments/${commentId}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchComments();
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">Comments</h3>
            <div className="space-y-2 mb-4">
                {comments.map(c => (
                    <div key={c.id} className="mb-2">
                        <p>{c.text}</p>
                        <button className="text-blue-500 text-sm mr-2" onClick={() => setReplyTo(c.id)}>Reply</button>
                        <button className="text-red-500 text-sm" onClick={() => handleDeleteComment(c.id)}>Delete</button>

                        {replyTo === c.id && (
                            <div className="flex space-x-2 mt-1">
                                <input
                                    className="flex-1 border rounded p-1"
                                    value={replyText}
                                    onChange={e => setReplyText(e.target.value)}
                                />
                                <button
                                    className="bg-blue-500 text-white px-2 py-1 rounded"
                                    onClick={() => handleReply(c.id)}
                                >
                                    Send
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <div className="flex space-x-2">
                <input
                    className="flex-1 border rounded p-2"
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                />
                <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleAddComment}>
                    Add
                </button>
            </div>
        </div>
    );
}
