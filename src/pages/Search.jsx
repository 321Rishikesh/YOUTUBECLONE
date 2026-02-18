import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getSearchResults } from '../utils/youtube';
import VideoCard from '../components/VideoCard';
import './pages.css';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextPageToken, setNextPageToken] = useState('');

  useEffect(() => {
    if (query) {
      fetchSearchResults(query);
    }
  }, [query]);

  const fetchSearchResults = async (searchQuery, token = '') => {
    try {
      setLoading(true);
      setError(null);
      console.log(`🔍 Searching YouTube for: "${searchQuery}"`);
      const data = await getSearchResults(searchQuery, token);
      console.log('✅ Search results:', data.items?.length || 0, 'items');
      if (token) {
        setVideos(prev => [...prev, ...(data.items || [])]);
      } else {
        setVideos(data.items || []);
      }
      setNextPageToken(data.nextPageToken || '');
    } catch (err) {
      console.error('❌ Search error:', err.message);
      setError('Failed to search videos. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    if (nextPageToken && query) {
      fetchSearchResults(query, nextPageToken);
    }
  };

  if (!query) {
    return (
      <div className="search-page">
        <h2>Enter a search term to find videos</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>⚠️ {error}</h2>
        <button onClick={() => fetchSearchResults(query)} className="load-more-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="search-page">
      <h2>Search Results for "<span>{query}</span>"</h2>

      {loading && videos.length === 0 ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Searching YouTube...</p>
        </div>
      ) : videos.length === 0 ? (
        <div className="no-results">No results found for "{query}"</div>
      ) : (
        <>
          <div className="search-results">
            {videos
              .filter(v => v.id?.videoId || v.id)
              .map((video) => {
                const videoId = video.id?.videoId || video.id;
                return (
                  <VideoCard key={videoId} video={{ ...video, id: videoId }} />
                );
              })}
          </div>

          {nextPageToken && (
            <div className="load-more-container">
              <button
                className="load-more-btn"
                onClick={handleLoadMore}
                disabled={loading}
              >
                {loading ? 'Loading...' : 'Load More Results'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
