import React, { useState } from 'react';
import { VideoCall } from './VideoCall';

export const VideoConsultationPage: React.FC = () => {
  const [roomId, setRoomId] = useState('');
  const [userId, setUserId] = useState('');
  const [isInCall, setIsInCall] = useState(false);

  const sdkAppId = parseInt(import.meta.env.VITE_TRTC_SDK_APP_ID || '20035563');

  const handleJoinCall = () => {
    if (roomId && userId) {
      setIsInCall(true);
    }
  };

  const handleLeaveCall = () => {
    setIsInCall(false);
  };

  if (isInCall) {
    return (
      <div className="min-h-screen bg-gray-100 p-4">
        <div className="max-w-4xl mx-auto">
          <VideoCall
            roomId={parseInt(roomId)}
            userId={userId}
            sdkAppId={sdkAppId}
            onLeave={handleLeaveCall}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Video Consultation
        </h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Room ID
            </label>
            <input
              type="number"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="Enter room ID"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleJoinCall}
            disabled={!roomId || !userId}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Join Video Call
          </button>
        </div>

        <div className="mt-6 text-sm text-gray-600">
          <p className="mb-2">
            <strong>How to use:</strong>
          </p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Get the room ID from your appointment confirmation</li>
            <li>Enter your name</li>
            <li>Click "Join Video Call"</li>
            <li>Allow camera and microphone access when prompted</li>
          </ol>
        </div>
      </div>
    </div>
  );
};