import React from 'react';
import { useAuth } from './hooks/useAuth';
import VideoDetails from './components/VideoDetails';
import Comments from './components/Comments';
import Notes from './components/Notes';


function App() {
  const token = useAuth();
  const videoId = 'YOUR_VIDEO_ID'; // Replace with your unlisted video ID


  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <a href="https://you-tube-companion-dashboard-wine.vercel.app/api/auth/google" className="bg-red-500 text-white px-6 py-3 rounded-lg">
          Login with Google
        </a>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">YouTube Companion Dashboard</h1>
      <div className="max-w-4xl mx-auto space-y-6">
        <VideoDetails videoId={videoId} token={token} />
        <Comments videoId={videoId} token={token} />
        <Notes token={token} />
      </div>
    </div>
  );
}


export default App;