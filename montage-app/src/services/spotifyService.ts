import axios from 'axios';
import { Track, SpotifyApiResponse } from '../types';

const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';

class SpotifyService {
  private accessToken: string | null = null;

  async searchTracks(query: string, limit: number = 10): Promise<Track[]> {
    try {
      if (!this.accessToken) {
        await this.authenticate();
      }

      const response = await axios.get(`${SPOTIFY_API_BASE}/search`, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
        params: {
          q: query,
          type: 'track',
          limit,
        },
      });

      return this.transformTracks(response.data.tracks.items);
    } catch (error) {
      console.error('Error searching tracks:', error);
      return [];
    }
  }

  async getRecommendations(seedGenres: string[] = [], limit: number = 10): Promise<Track[]> {
    try {
      if (!this.accessToken) {
        await this.authenticate();
      }

      const response = await axios.get(`${SPOTIFY_API_BASE}/recommendations`, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
        params: {
          seed_genres: seedGenres.join(','),
          limit,
        },
      });

      return this.transformTracks(response.data.tracks);
    } catch (error) {
      console.error('Error getting recommendations:', error);
      return [];
    }
  }

  private async authenticate(): Promise<void> {
    try {
      // In a real app, you'd implement proper OAuth flow
      // For demo purposes, we'll use a mock token
      this.accessToken = 'mock_token';
    } catch (error) {
      console.error('Authentication failed:', error);
      throw new Error('Failed to authenticate with Spotify');
    }
  }

  private transformTracks(tracks: any[]): Track[] {
    return tracks.map(track => ({
      id: track.id,
      name: track.name,
      artist: track.artists[0]?.name || 'Unknown Artist',
      duration: Math.round(track.duration_ms / 1000),
      previewUrl: track.preview_url,
      albumArt: track.album?.images[0]?.url,
    }));
  }
}

export const spotifyService = new SpotifyService();







