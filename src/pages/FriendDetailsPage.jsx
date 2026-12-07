import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import callIcon from '../../assets/call.png';
import textIcon from '../../assets/text.png';
import videoIcon from '../../assets/video.png';
import NotFoundPage from './NotFoundPage.jsx';
import { useInteractions } from '../context/InteractionContext.jsx';
import './FriendDetailsPage.css';

const statusLabels = {
  overdue: 'Overdue',
  'almost due': 'Almost Due',
  'on-track': 'On Track',
};

const checkInActions = [
  { type: 'call', label: 'Call', icon: callIcon },
  { type: 'text', label: 'Text', icon: textIcon },
  { type: 'video', label: 'Video', icon: videoIcon },
];

function formatDueDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function initialsFor(name) {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('');
}

function ActionIcon({ kind }) {
  const paths = {
    snooze: <><path d="M8 2h8" /><path d="M12 6v6l4 2" /><circle cx="12" cy="12" r="9" /></>,
    archive: <><path d="M3 5h18v4H3z" /><path d="M5 9v11h14V9" /><path d="M10 13h4" /></>,
    delete: <><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="m19 6-1 14H6L5 6" /><path d="M10 11v5M14 11v5" /></>,
    edit: <><path d="m15 5 4 4" /><path d="M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z" /></>,
  };

  return (
    <svg className="friend-details__action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}

export default function FriendDetailsPage() {
  const { id } = useParams();
  const { addInteraction } = useInteractions();
  const [friends, setFriends] = useState(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [toast, setToast] = useState(null);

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

  const friend = friends?.find((item) => String(item.id) === id);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  if (friends === null) {
    return <div className="friend-details__loading" role="status" aria-live="polite"><span />Loading friend details…</div>;
  }
  if (!friend) return <NotFoundPage />;

  const handleCheckIn = (type, label) => {
    try {
      addInteraction({ friendId: friend.id, type, friendName: friend.name });
      setToast({ kind: 'success', message: `${label} check-in saved for ${friend.name}.` });
    } catch {
      setToast({ kind: 'error', message: 'Could not save this check-in. Please try again.' });
    }
  };

  return (
    <section className="friend-details" aria-label={`${friend.name} details`}>
      <aside className="friend-details__profile panel-card">
        <div className="friend-details__portrait-wrap">
          {imageFailed ? (
            <span className="friend-details__portrait-fallback" role="img" aria-label={`${friend.name} portrait unavailable`}>
              {initialsFor(friend.name)}
            </span>
          ) : (
            <img
              className="friend-details__portrait"
              src={friend.picture}
              alt={friend.name}
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
        <h1 className="friend-details__name">{friend.name}</h1>
        <span className={`friend-details__status friend-details__status--${friend.status.replaceAll(' ', '-')}`}>
          <span aria-hidden="true" />{statusLabels[friend.status]}
        </span>
        <div className="friend-details__tags" aria-label="Friend tags">
          {friend.tags.map((tag) => <span className="friend-details__tag" key={tag}>{tag}</span>)}
        </div>
        <p className="friend-details__bio">“{friend.bio}”</p>
        <a className="friend-details__email" href={`mailto:${friend.email}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
          <span>{friend.email}</span>
        </a>
        <div className="friend-details__profile-actions">
          <button type="button" className="friend-details__profile-button"><ActionIcon kind="snooze" />Snooze 2 Weeks</button>
          <button type="button" className="friend-details__profile-button"><ActionIcon kind="archive" />Archive</button>
          <button type="button" className="friend-details__profile-button friend-details__profile-button--delete"><ActionIcon kind="delete" />Delete</button>
        </div>
      </aside>

      <div className="friend-details__content">
        <div className="friend-details__stats">
          <article className="friend-details__stat panel-card">
            <span className="friend-details__stat-icon friend-details__stat-icon--contact" aria-hidden="true">◷</span>
            <span className="friend-details__stat-label">Days Since Last Contact</span>
            <strong>{friend.days_since_contact}</strong>
            <span className="friend-details__stat-note">days ago</span>
          </article>
          <article className="friend-details__stat panel-card">
            <span className="friend-details__stat-icon friend-details__stat-icon--goal" aria-hidden="true">◎</span>
            <span className="friend-details__stat-label">Relationship Goal</span>
            <strong>{friend.goal}</strong>
            <span className="friend-details__stat-note">days</span>
          </article>
          <article className="friend-details__stat panel-card">
            <span className="friend-details__stat-icon friend-details__stat-icon--due" aria-hidden="true">▦</span>
            <span className="friend-details__stat-label">Next Due Date</span>
            <strong className="friend-details__stat-date">{formatDueDate(friend.next_due_date)}</strong>
            <span className="friend-details__stat-note">Suggested check-in</span>
          </article>
        </div>

        <section className="friend-details__goal panel-card" aria-labelledby="relationship-goal-title">
          <div>
            <h2 id="relationship-goal-title">Relationship Goal</h2>
            <p>Stay in touch every <strong>{friend.goal} days</strong> to keep this friendship strong.</p>
          </div>
          <button type="button" className="friend-details__edit-button"><ActionIcon kind="edit" />Edit</button>
        </section>

        <section className="friend-details__checkin panel-card" aria-labelledby="quick-checkin-title">
          <h2 id="quick-checkin-title">Quick Check-In</h2>
          <p>Log a recent interaction with {friend.name.split(' ')[0]}</p>
          <div className="friend-details__checkin-actions">
            {checkInActions.map(({ type, label, icon }) => (
              <button className={`friend-details__checkin-button friend-details__checkin-button--${type}`} type="button" key={type} onClick={() => handleCheckIn(type, label)}>
                <img src={icon} alt="" aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </section>
      </div>

      {toast && (
        <div className={`friend-details__toast friend-details__toast--${toast.kind}`} role="status" aria-live="polite">
          <span aria-hidden="true">{toast.kind === 'success' ? '✓' : '!'}</span>{toast.message}
        </div>
      )}
    </section>
  );
}
