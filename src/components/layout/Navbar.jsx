import '../../styles/components/Navbar.css';
export default function Navbar({
  user,
  onNotifications
}) {
  return <header className="role-navbar">
    <div className="role-navbar-title">
      finbank360
      <span>/</span>
      {' '}
      Dashboard
    </div>
    <div className="role-navbar-actions">
      <span className="secure-label">
        <i />
        {' '}
        Secure connection
      </span>
      <button className="icon-button"
        title="Notifications"
        onClick={onNotifications}>
        ♧
      </button>
      <span className="top-avatar">
        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
      </span>
    </div>
  </header>;
}

