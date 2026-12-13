import '../../styles/components/Sidebar.css';
export default function Sidebar({
  items = [],
  active,
  user,
  onNavigate,
  onLogout
}) {
  return <aside className="role-sidebar">
    <div className="brand">
      <span className="brand-mark">F</span>
      <span>
        finbank
        <span className="brand-light">360</span>
      </span>
    </div>
    <div className="workspace-label">WORKSPACE</div>
    <nav>
      {items.map(item => <button key={item}
        onClick={() => onNavigate(item)}
        className={active === item ? 'active' : ''}>
        {item}
      </button>)}
    </nav>
    <div className="role-sidebar-user">
      <span className="avatar">
        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
      </span>
      <span className="user-lines">
        <strong>
          {user?.name || 'User'}
        </strong>
        <small>
          {user?.role?.toLowerCase()}
        </small>
      </span>
      <button onClick={onLogout}
        aria-label="Sign out">
        ↪
      </button>
    </div>
  </aside>;
}

