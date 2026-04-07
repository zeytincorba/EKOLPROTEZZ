import React, { useEffect, useRef, useState } from 'react';
import { trtcService, TRTCConfig } from '../services/trtcService';

interface VideoCallProps {
  roomId: number;
  userId: string;
  sdkAppId: number;
  onLeave?: () => void;
}

export const VideoCall: React.FC<VideoCallProps> = ({
  roomId,
  userId,
  sdkAppId,
  onLeave,
}) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [isJoined, setIsJoined] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [remoteUsers, setRemoteUsers] = useState<string[]>([]);

  useEffect(() => {
    const joinRoom = async () => {
      try {
        const config: TRTCConfig = {
          sdkAppId,
          userId,
          roomId,
        };

        await trtcService.joinRoom(config);
        setIsJoined(true);

        // Play local stream
        const localStream = trtcService.getLocalStream();
        if (localVideoRef.current && localStream) {
          localVideoRef.current.srcObject = localStream.getMediaStream();
        }

        // Handle remote streams
        const client = trtcService.getClient();
        client.on('stream-subscribed', (event: any) => {
          const remoteStream = event.stream;
          if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = remoteStream.getMediaStream();
          }
          setRemoteUsers([remoteStream.getUserId()]);
        });

        client.on('stream-removed', () => {
          setRemoteUsers([]);
          if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = null;
          }
        });

      } catch (error) {
        console.error('Failed to join room:', error);
        alert('Failed to join video call. Please check your connection and try again.');
      }
    };

    if (!isJoined) {
      joinRoom();
    }

    return () => {
      // Cleanup on unmount
      if (isJoined) {
        trtcService.leaveRoom();
      }
    };
  }, [roomId, userId, sdkAppId, isJoined]);

  const handleLeaveRoom = async () => {
    try {
      await trtcService.leaveRoom();
      setIsJoined(false);
      onLeave?.();
    } catch (error) {
      console.error('Failed to leave room:', error);
    }
  };

  const toggleAudio = async () => {
    try {
      await trtcService.muteAudio(!isAudioMuted);
      setIsAudioMuted(!isAudioMuted);
    } catch (error) {
      console.error('Failed to toggle audio:', error);
    }
  };

  const toggleVideo = async () => {
    try {
      await trtcService.muteVideo(!isVideoMuted);
      setIsVideoMuted(!isVideoMuted);
    } catch (error) {
      console.error('Failed to toggle video:', error);
    }
  };

  return (
    <div className="video-call-container bg-gray-900 text-white p-4 rounded-lg">
      <div className="video-grid grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Local Video */}
        <div className="video-wrapper">
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-48 bg-black rounded-lg object-cover"
          />
          <p className="text-sm mt-2">You ({userId})</p>
        </div>

        {/* Remote Video */}
        {remoteUsers.length > 0 ? (
          <div className="video-wrapper">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-48 bg-black rounded-lg object-cover"
            />
            <p className="text-sm mt-2">Remote User ({remoteUsers[0]})</p>
          </div>
        ) : (
          <div className="w-full h-48 bg-gray-800 rounded-lg flex items-center justify-center">
            <p className="text-gray-400">Waiting for other participants...</p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="controls flex justify-center space-x-4">
        <button
          onClick={toggleAudio}
          className={`px-4 py-2 rounded-lg ${
            isAudioMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isAudioMuted ? 'Unmute Audio' : 'Mute Audio'}
        </button>

        <button
          onClick={toggleVideo}
          className={`px-4 py-2 rounded-lg ${
            isVideoMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isVideoMuted ? 'Unmute Video' : 'Mute Video'}
        </button>

        <button
          onClick={handleLeaveRoom}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
        >
          Leave Call
        </button>
      </div>
    </div>
  );
};