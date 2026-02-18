import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getVideoDetails, getRelatedVideos, getTrendingVideos } from '../utils/youtube';
import { formatViews, formatDate } from '../utils/format';
import VideoCard from '../components/VideoCard';
import CommentSection from '../components/CommentSection';
import './pages.css';

export default function Watch() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    if (id) {
      fetchVideoData();
    }
  }, [id]);

  const fetchVideoData = async () => {
    if (!id) return;
    setLoading(true);
    setApiError(null);

    // Fetch video details and related videos independently (one failure won't block the other)
    const videoPromise = getVideoDetails(id).catch((err) => {
      setApiError(err.message);
      return null;
    });
    const relatedPromise = getRelatedVideos(id)
      .then((res) => res.items || [])
      .catch(() => []);

    const [videoData, related] = await Promise.all([videoPromise, relatedPromise]);
    setVideo(videoData);

    // Use related videos, or fallback to trending if related fails/returns empty
    let videos = related?.length > 0 ? related : [];
    if (videos.length === 0) {
      try {
        const trending = await getTrendingVideos();
        videos = trending.items || [];
      } catch {
        videos = [];
      }
    }
    // Filter out the current video from recommended
    const filtered = videos.filter((v) => (v.id?.videoId ?? v.id) !== id);
    setRelatedVideos(filtered);
    setLoading(false);
  };

  if (!id) {
    return (
      <div className="error-container">
        <h2>⚠️ No video ID in URL</h2>
        <p className="error-hint">Use /watch/VIDEO_ID to watch a video.</p>
      </div>
    );
  }

  // Show video player immediately - embed works without API. Metadata loads in background.
  const snippet = video?.snippet;
  const statistics = video?.statistics || { viewCount: '0', likeCount: '0' };
  const fullDescription = snippet?.description || '';
  const description = showMore ? fullDescription : fullDescription.substring(0, 200);

  return (
    <div className="watch-page">
      <div className="watch-container">
        <div className="video-player-section">
          <div className="video-player">
            <iframe
              src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1`}
              title={snippet?.title || 'YouTube video player'}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
            />
          </div>

          <div className="video-info-section">
            {apiError && (
              <div className="api-error-banner">
                <span>⚠️ {apiError}</span>
                <button onClick={fetchVideoData} className="retry-link">Retry</button>
              </div>
            )}
            <div className="videoHeader">
              <img
                src="https://www.youtube.com/s/desktop/6c45848e/img/favicon_32x32.png"
                alt="Channel avatar"
                className="avatar"
              />
              <div className="videoInfo">
                <h2>{snippet?.title || 'Video'}</h2>
                <p className="channel-name">{snippet?.channelTitle || '—'}</p>
                {snippet?.publishedAt && (
                  <span className="view-date">
                    {formatViews(statistics?.viewCount || 0)} views • {new Date(snippet.publishedAt).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>

            <div className="video-actions">
              <button className="action-btn">👍 {formatViews(statistics?.likeCount || 0)}</button>
              <button className="action-btn">👎</button>
              <button className="action-btn">📤 Share</button>
              <button className="action-btn">🔗 Save</button>
              <button className="action-btn subscribe-btn">⬆ Subscribe</button>
              <button className="action-btn">⋮ More</button>
            </div>

            {fullDescription && (
              <div className="video-description">
                <p>
                  {description}
                  {fullDescription.length > 200 && (
                    <>
                      {!showMore && '...'}
                      <button
                        className="show-more-btn"
                        onClick={() => setShowMore(!showMore)}
                      >
                        {showMore ? 'Show less' : 'Show more'}
                      </button>
                    </>
                  )}
                </p>
              </div>
            )}

            <CommentSection videoId={id} />
          </div>
        </div>

        <div className="related-videos-section">
          <h3>Recommended</h3>
          <div className="related-videos-container">
            {relatedVideos.map((video) => (
              <VideoCard key={video.id.videoId || video.id} video={video} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
