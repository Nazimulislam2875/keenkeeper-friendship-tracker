import { useEffect, useMemo, useState } from 'react';
import callIcon from '../../assets/call.png';
import textIcon from '../../assets/text.png';
import videoIcon from '../../assets/video.png';
import { useInteractions } from '../context/InteractionContext.jsx';
import './TimelinePage.css';

const interactionTypes = {
  call: { label: 'Call', icon: callIcon },
  text: { label: 'Text', icon: textIcon },
  video: { label: 'Video', icon: videoIcon },
};

function formatInteractionDate(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return 'Date unavailable';

  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TimelinePage() {
  const { interactions } = useInteractions();
  const [filter, setFilter] = useState('all');
  const [friends, setFriends] = useState(null);

  useEffect(() => {
    let cancelled = false;
    import('../data/friends.json')
      .then(({ default: friendData }) => {
        if (!cancelled) setFriends(friendData);
      })
      .catch(() => {
        if (!cancelled) setFriends([]);
      });

    return () => { cancelled = true; };
  }, []);

  const friendById = useMemo(
    () => new Map((friends ?? []).map((friend) => [String(friend.id), friend])),
    [friends],
  );
  const visibleInteractions = filter === 'all'
    ? interactions
    : interactions.filter((interaction) => interaction.type === filter);

  return (
    <section className="timeline-page" aria-labelledby="timeline-title">
      <h1 className="timeline-page__title" id="timeline-title">Timeline</h1>

      <div className="timeline-page__controls">
        <label className="visually-hidden" htmlFor="timeline-filter">Filter timeline</label>
        <select
          className="timeline-page__filter"
          id="timeline-filter"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">All</option>
          <option value="call">Call</option>
          <option value="text">Text</option>
          <option value="video">Video</option>
        </select>
        <svg className="timeline-page__filter-chevron" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </div>

      {friends === null ? (
        <div className="timeline-page__empty" role="status" aria-live="polite">Loading timeline…</div>
      ) : visibleInteractions.length === 0 ? (
        <div className="timeline-page__empty" role="status" aria-live="polite">
          {interactions.length === 0
            ? 'No interactions yet. Your check-ins will appear here.'
            : `No ${interactionTypes[filter]?.label ?? ''} interactions found.`}
        </div>
      ) : (
        <ol className="timeline-list" aria-label="Friendship interactions">
          {visibleInteractions.map((interaction, index) => {
            const type = interactionTypes[interaction.type];
            if (!type) return null;

            const friend = friendById.get(String(interaction.friendId));
            const fallbackTitle = friend ? `${type.label} with ${friend.name}` : type.label;
            const title = interaction.title || fallbackTitle;
            const titleSeparator = title.indexOf(' with ');
            const titleType = titleSeparator > -1 ? title.slice(0, titleSeparator) : type.label;
            const titleFriend = titleSeparator > -1 ? title.slice(titleSeparator + 6) : '';

            return (
              <li className="timeline-card" key={interaction.id ?? `${interaction.friendId}-${interaction.date}-${index}`}>
                <img className="timeline-card__icon" src={type.icon} alt="" aria-hidden="true" />
                <div className="timeline-card__content">
                  <h2 className="timeline-card__title">
                    <span className="timeline-card__type">{titleType}</span>
                    {titleFriend && <span className="timeline-card__friend"> with {titleFriend}</span>}
                  </h2>
                  <time className="timeline-card__date" dateTime={interaction.date}>
                    {formatInteractionDate(interaction.date)}
                  </time>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
