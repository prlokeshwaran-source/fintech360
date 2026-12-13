import Navbar from './Navbar';
import Sidebar from './Sidebar';
import '../../styles/components/DashboardLayout.css';
export default function DashboardLayout({
  children,
  items,
  active,
  user,
  onNavigate,
  onLogout
}) {
  return <div className="role-dashboard-layout">
    <Sidebar items={items}
      active={active}
      user={user}
      onNavigate={onNavigate}
      onLogout={onLogout} />
    <main className="role-dashboard-main">
      <Navbar user={user}
        onNotifications={() => onNavigate('Notifications')} />
      <div className="role-dashboard-content">
        {children}
      </div>
      <footer className="role-dashboard-footer">
        <span>© {new Date().getFullYear()} finbank360. All rights reserved.</span>
        <span>Need help? <a href="mailto:support@finbank360.com">Contact support</a></span>
      </footer>
    </main>
  </div>;
}

