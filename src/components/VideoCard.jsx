import { useNavigate } from 'react-router-dom';
import { formatViews, formatDate, truncateTitle, formatDuration } from '../utils/format';
import './VideoCard.css';

export default function VideoCard({ video }) {
  const navigate = useNavigate();

  if (!video) return null;

  const videoId = video.id?.videoId ?? video.id;
  const snippet = video.snippet;
  const statistics = video.statistics;
  const contentDetails = video.contentDetails;

  if (!snippet || !videoId) return null;

  const handleClick = () => {
    navigate(`/watch/${videoId}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const handleChannelClick = (e) => {
    e.stopPropagation();
    if (snippet.channelId) {
      navigate(`/channel/${snippet.channelId}`);
    }
  };

  const thumbnailUrl = snippet.thumbnails?.medium?.url || 
                       snippet.thumbnails?.default?.url || 
                       'https://via.placeholder.com/320x180?text=No+Image';

  const duration = contentDetails?.duration ? formatDuration(contentDetails.duration) : '';

  return (
    <div
      className="video-card"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className="video-thumbnail">
        <img
          src={thumbnailUrl}
          alt={snippet.title || 'Video thumbnail'}
          loading="lazy"
        />
        {duration && <div className="video-duration">{duration}</div>}
      </div>
      <div className="video-info">
        <div className="channel-avatar">
          <img
            src="https://www.youtube.com/s/desktop/6c45848e/img/favicon_32x32.png"
            alt="Channel avatar"
          />
        </div>
        <div className="video-details">
          <h3 className="video-title" title={snippet.title}>
            {truncateTitle(snippet.title || 'Untitled', 60)}
          </h3>
          {snippet.channelTitle && (
            <p 
              className="channel-name" 
              onClick={handleChannelClick}
              title={snippet.channelTitle}
            >
              {snippet.channelTitle}
            </p>
          )}
          <p className="video-stats">
            {formatViews(statistics?.viewCount || 0)} views • {formatDate(snippet.publishedAt)}
          </p>
        </div>
      </div>
    </div>
  );
}
