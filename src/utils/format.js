export const formatViews = (views) => {
  if (!views) return '0';
  views = parseInt(views);
  if (views >= 1000000) {
    return (views / 1000000).toFixed(1) + 'M';
  } else if (views >= 1000) {
    return (views / 1000).toFixed(1) + 'K';
  }
  return views.toString();
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return 'Today';
  if (diffDays === 2) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
};

export const truncateTitle = (title, length = 50) => {
  if (title.length > length) {
    return title.substring(0, length) + '...';
  }
  return title;
};

export const truncateDescription = (description, length = 100) => {
  if (!description || description.length <= length) return description || '';
  return description.substring(0, length) + '...';
};

/** Parse YouTube ISO 8601 duration (e.g. PT1H2M10S) to readable format */
export const formatDuration = (duration) => {
  if (!duration) return '';
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '';
  const hours = parseInt(match[1] || 0);
  const mins = parseInt(match[2] || 0);
  const secs = parseInt(match[3] || 0);
  const parts = [];
  if (hours > 0) parts.push(hours.toString());
  parts.push(mins.toString().padStart(hours > 0 ? 2 : 1, '0'));
  parts.push(secs.toString().padStart(2, '0'));
  return parts.join(':');
};
