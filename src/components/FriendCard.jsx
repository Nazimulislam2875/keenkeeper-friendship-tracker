import { useState } from 'react';
import { Link } from 'react-router-dom';

const statusLabels = {
  overdue: 'Overdue',
  'almost due': 'Almost Due',
  'on-track': 'On-Track',
};

export default function FriendCard({ friend }) {
  const [imageFailed, setImageFailed] = useState(false);
  const statusClass = friend.status.replaceAll(' ', '-');
  const initials = friend.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

  return (
    <Link
      className="friend-card"
      to={`/friends/${friend.id}`}
      aria-label={`View details for ${friend.name}`}
    >
      <span className="friend-card__portrait">
        {imageFailed ? (
          <span className="friend-card__fallback" role="img" aria-label={`${friend.name} portrait unavailable`}>
            {initials}
          </span>
        ) : (
          <img
            className="friend-card__image"
            src={friend.picture}
            alt={`${friend.name}`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
      </span>
      <span className="friend-card__name">{friend.name}</span>
      <span className="friend-card__last-contact">
        {friend.days_since_contact} {friend.days_since_contact === 1 ? 'day' : 'days'} ago
      </span>
      <span className="friend-card__tags" aria-label="Tags">
        {friend.tags.map((tag) => <span className="friend-card__tag" key={tag}>{tag}</span>)}
      </span>
      <span className={`status-badge status-badge--${statusClass}`}>
        {statusLabels[friend.status]}
      </span>
    </Link>
  );
}
