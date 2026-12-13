import formatDate from '../../utils/formatDate';
import '../../styles/components/NotificationCard.css';
export default function NotificationCard({
  notification,
  onRead
}) {
  return <article className="notification-card">
    <div className="activity-symbol">♧</div>
    <div className="notification-card-copy">
      <strong>
        {notification?.title || notification?.message}
      </strong>
      <small>
        {formatDate(notification?.createdAt)}
      </small>
    </div>
    {!notification?.read && <>
      <span className="notification-unread"
        aria-label="Unread" />
      <button className="link-button"
        onClick={() => onRead?.(notification)}>
        Mark read
      </button>
    </>}
  </article>;
}

