import { useEffect, useState } from 'react';
import FriendCard from '../components/FriendCard.jsx';
import SummaryCard from '../components/SummaryCard.jsx';
import { useInteractions } from '../context/InteractionContext.jsx';
import './HomePage.css';

function AddIcon() {
  return (
    <svg
      className="add-friend-button__icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export default function HomePage() {
  const { interactions } = useInteractions();
  const [friends, setFriends] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    import('../data/friends.json')
      .then(({ default: friendData }) => {
        if (!cancelled) setFriends(friendData);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const onTrackCount = friends?.filter((friend) => friend.status === 'on-track').length ?? 0;
  const needAttentionCount = friends?.filter(
    (friend) => friend.status === 'overdue' || friend.status === 'almost due',
  ).length ?? 0;
  const now = new Date();
  const interactionsThisMonth = interactions.filter((interaction) => {
    const type = String(interaction?.type ?? '').toLowerCase();
    if (!['call', 'text', 'video'].includes(type)) return false;

    const date = new Date(interaction?.date);
    return Number.isFinite(date.getTime())
      && date.getFullYear() === now.getFullYear()
      && date.getMonth() === now.getMonth();
  }).length;

  return (
    <div className="home-page">
      <section className="home-banner" aria-labelledby="home-title">
        <h1 className="home-banner__title" id="home-title">Friends to keep close in your life</h1>
        <p className="home-banner__subtitle">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <button className="add-friend-button" type="button">
          <AddIcon />
          <span>Add a Friend</span>
        </button>
      </section>

      {friends === null && !loadFailed && (
        <div className="home-loading" role="status" aria-live="polite">
          <span className="home-loading__spinner" aria-hidden="true" />
          <span>Loading your friends…</span>
        </div>
      )}

      {loadFailed && (
        <p className="home-error" role="alert">Your friends could not be loaded. Please refresh to try again.</p>
      )}

      {friends && (
        <>
          <section className="summary-grid" aria-label="Friendship summary">
            <SummaryCard label="Total Friends" value={friends.length} />
            <SummaryCard label="On Track" value={onTrackCount} />
            <SummaryCard label="Need Attention" value={needAttentionCount} />
            <SummaryCard label="Interactions This Month" value={interactionsThisMonth} />
          </section>

          <section className="friends-section" aria-labelledby="friends-title">
            <h2 className="friends-section__title" id="friends-title">Your Friends</h2>
            <div className="friends-grid">
              {friends.map((friend) => <FriendCard friend={friend} key={friend.id} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
