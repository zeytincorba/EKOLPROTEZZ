import TRTC from 'trtc-sdk-v5';
import { tcbApp } from '../lib/cloudbase';

export interface TRTCConfig {
  sdkAppId: number;
  userId: string;
  roomId: number;
}

export class TRTCService {
  private client: any = null;
  private localStream: any = null;
  private remoteStreams: Map<string, any> = new Map();

  constructor() {
    // Initialize TRTC
  }

  async generateUserSig(userId: string, sdkAppId: number): Promise<string> {
    try {
      const result = await tcbApp.callFunction({
        name: 'generateUserSig',
        data: {
          userId,
          sdkAppId,
          secretKey: import.meta.env.VITE_TRTC_SDK_SECRET_KEY,
        },
      });

      if (result.code === 200) {
        return result.data.userSig;
      } else {
        throw new Error(result.message || 'Failed to generate UserSig');
      }
    } catch (error) {
      console.error('Error generating UserSig:', error);
      throw error;
    }
  }

  async joinRoom(config: TRTCConfig): Promise<void> {
    try {
      const userSig = await this.generateUserSig(config.userId, config.sdkAppId);

      this.client = TRTC.createClient({
        sdkAppId: config.sdkAppId,
        userId: config.userId,
        userSig,
        mode: 'rtc',
      });

      await this.client.join({ roomId: config.roomId });

      // Create and publish local stream
      this.localStream = TRTC.createStream({
        userId: config.userId,
        audio: true,
        video: true,
      });

      await this.localStream.initialize();
      await this.client.publish(this.localStream);

      // Handle remote streams
      this.client.on('stream-added', (event: any) => {
        const remoteStream = event.stream;
        this.client.subscribe(remoteStream);
      });

      this.client.on('stream-subscribed', (event: any) => {
        const remoteStream = event.stream;
        this.remoteStreams.set(remoteStream.getUserId(), remoteStream);
      });

      this.client.on('stream-removed', (event: any) => {
        const remoteStream = event.stream;
        this.remoteStreams.delete(remoteStream.getUserId());
      });

    } catch (error) {
      console.error('Failed to join TRTC room:', error);
      throw error;
    }
  }

  async leaveRoom(): Promise<void> {
    try {
      if (this.localStream) {
        this.localStream.stop();
        this.localStream.close();
        this.localStream = null;
      }

      if (this.client) {
        await this.client.leave();
        this.client.destroy();
        this.client = null;
      }

      this.remoteStreams.clear();
    } catch (error) {
      console.error('Failed to leave TRTC room:', error);
      throw error;
    }
  }

  async muteAudio(muted: boolean): Promise<void> {
    if (this.localStream) {
      if (muted) {
        this.localStream.muteAudio();
      } else {
        this.localStream.unmuteAudio();
      }
    }
  }

  async muteVideo(muted: boolean): Promise<void> {
    if (this.localStream) {
      if (muted) {
        this.localStream.muteVideo();
      } else {
        this.localStream.unmuteVideo();
      }
    }
  }

  getLocalStream(): any {
    return this.localStream;
  }

  getRemoteStreams(): Map<string, any> {
    return this.remoteStreams;
  }

  getClient(): any {
    return this.client;
  }
}

export const trtcService = new TRTCService();