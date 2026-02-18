import axios from 'axios';

// Support both env variable names (YouTube Data API v3 uses Google API key)
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || import.meta.env.VITE_RAPID_API_KEY;
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

const axiosInstance = axios.create();
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    const message = error.response?.data?.error?.message || error.message;
    console.error('❌ API Error:', message);
    return Promise.reject(error);
  }
);

export const getTrendingVideos = async (pageToken = '') => {
  if (!API_KEY) throw new Error('YouTube API key is missing. Add VITE_YOUTUBE_API_KEY or VITE_RAPID_API_KEY to your .env file.');
  try {
    const url = `${YOUTUBE_API_BASE}/videos?part=snippet,statistics,contentDetails&chart=mostPopular&regionCode=US&maxResults=12&key=${API_KEY}${pageToken ? `&pageToken=${pageToken}` : ''}`;
    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getSearchResults = async (query, pageToken = '') => {
  try {
    const url = `${YOUTUBE_API_BASE}/search?part=snippet&maxResults=25&q=${encodeURIComponent(query)}&key=${API_KEY}${pageToken ? `&pageToken=${pageToken}` : ''}`;
    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};

function getApiErrorMessage(error) {
  const errData = error.response?.data?.error;
  const apiMsg = errData?.message;
  if (apiMsg) return apiMsg;
  const reason = errData?.errors?.[0]?.reason || errData?.errors?.[0]?.message;
  if (reason) return `${reason}`;
  if (error.response?.status === 403) return 'API access denied. Enable YouTube Data API v3 and check your key.';
  if (error.response?.status === 400) return 'Bad request. Ensure API key is valid and YouTube Data API v3 is enabled.';
  return error.message || 'Unknown error';
}

export const getVideoDetails = async (videoId) => {
  if (!API_KEY) {
    throw new Error('YouTube API key is missing. Add VITE_YOUTUBE_API_KEY or VITE_RAPID_API_KEY to youtubeclone/.env');
  }
  if (!videoId || typeof videoId !== 'string' || !videoId.trim()) {
    throw new Error('Video ID is required');
  }
  const trimmedId = videoId.trim();
  try {
    const url = `${YOUTUBE_API_BASE}/videos?part=snippet,statistics,contentDetails&id=${encodeURIComponent(trimmedId)}&key=${API_KEY}`;
    const response = await axiosInstance.get(url);
    const items = response.data?.items;
    if (!items || items.length === 0) {
      throw new Error('Video not found. It may be private, deleted, or the ID is invalid.');
    }
    return items[0];
  } catch (error) {
    const message = getApiErrorMessage(error);
    throw new Error(message);
  }
};

export const getRelatedVideos = async (videoId) => {
  try {
    const url = `${YOUTUBE_API_BASE}/search?part=snippet&relatedToVideoId=${videoId}&maxResults=12&type=video&key=${API_KEY}`;
    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getComments = async (videoId, pageToken = '') => {
  try {
    const url = `${YOUTUBE_API_BASE}/commentThreads?part=snippet&videoId=${videoId}&maxResults=12&textFormat=plainText&key=${API_KEY}${pageToken ? `&pageToken=${pageToken}` : ''}`;
    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};
