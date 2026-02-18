import { useEffect, useState } from 'react';
import { getTrendingVideos } from '../utils/youtube';
import VideoCard from '../components/VideoCard';
import './pages.css';

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextPageToken, setNextPageToken] = useState('');

  useEffect(() => {
    fetchTrendingVideos();
  }, []);

  const fetchTrendingVideos = async (token = '') => {
    try {
      setLoading(true);
      setError(null);
      console.log('🎬 Fetching trending videos from YouTube API...');
      const data = await getTrendingVideos(token);
      console.log('✅ Videos fetched:', data.items?.length || 0, 'videos');
      if (token) {
        setVideos(prev => [...prev, ...(data.items || [])]);
      } else {
        setVideos(data.items || []);
      }
      setNextPageToken(data.nextPageToken || '');
    } catch (err) {
      console.error('❌ Error fetching videos:', err.message);
      setError('Failed to load videos. Please check your API key and internet connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    if (nextPageToken) {
      fetchTrendingVideos(nextPageToken);
    }
  };

  if (error) {
    return (
      <div className="error-container">
        <h2>⚠️ {error}</h2>
        <p>Add VITE_YOUTUBE_API_KEY or VITE_RAPID_API_KEY to your .env file with a Google API key.</p>
        <button onClick={() => fetchTrendingVideos()} className="load-more-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="page-header">
        <h1>Trending</h1>
      </div>

      {loading && videos.length === 0 ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading videos from YouTube...</p>
        </div>
      ) : videos.length === 0 ? (
        <div className="no-results">No videos found</div>
      ) : (
        <>
          <div className="videos-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          {nextPageToken && (
            <div className="load-more-container">
              <button
                className="load-more-btn"
                onClick={handleLoadMore}
                disabled={loading}
              >
                {loading ? 'Loading...' : 'Load More Videos'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
