import { useEffect, useState } from 'react';
import { getComments } from '../utils/youtube';
import { formatDate } from '../utils/format';
import './CommentSection.css';

export default function CommentSection({ videoId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('💬 Fetching comments for video:', videoId);
        const data = await getComments(videoId);
        console.log('✅ Comments fetched:', data.items?.length || 0);
        setComments(data.items || []);
      } catch (err) {
        console.error('❌ Error fetching comments:', err.message);
        setError('Unable to load comments at this time.');
      } finally {
        setLoading(false);
      }
    };

    if (videoId) {
      fetchComments();
    }
  }, [videoId]);

  if (loading) return <div className="comments-loading">Loading comments...</div>;

  if (error) {
    return (
      <div className="comment-section">
        <div className="comments-header">
          <h3>Comments</h3>
        </div>
        <div className="comments-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="comment-section">
      <div className="comments-header">
        <h3>{comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}</h3>
      </div>

      <div className="comments-container">
        {comments.length > 0 ? (
          comments.map((comment) => {
            const reply = comment.snippet.topLevelComment.snippet;
            const replyCount = comment.snippet.replyCount;

            return (
              <div key={comment.id} className="comment">
                <img
                  src={reply.authorProfileImageUrl}
                  alt={reply.authorDisplayName}
                  className="comment-avatar"
                />
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">{reply.authorDisplayName}</span>
                    <span className="comment-date">{formatDate(reply.publishedAt)}</span>
                  </div>
                  <p className="comment-text">{reply.textOriginal || reply.textDisplay || ''}</p>
                  <div className="comment-stats">
                    <button className="like-btn">👍 {reply.likeCount}</button>
                    {replyCount > 0 && (
                      <button className="reply-btn">↩️ {replyCount} replies</button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="no-comments">No comments yet</p>
        )}
      </div>
    </div>
  );
}
