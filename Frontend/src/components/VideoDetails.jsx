import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';



export default function VideoDetails({ videoId, token }) {
    const [video, setVideo] = useState(null);


    useEffect(() => {
        fetch(`${API_BASE_URL}/video/${videoId}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => res.json())
            .then(data => setVideo(data))
            .catch(err => console.error(err));
    }, [videoId, token]);


    if (!video) return <div className="text-center">Loading video...</div>;


    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-2">{video.title}</h2>
            <p className="text-gray-700">{video.description}</p>
        </div>
    );
}