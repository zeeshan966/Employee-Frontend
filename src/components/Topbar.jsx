import Icon from './Icon.jsx';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenuClick} aria-label="Open navigation">
        <Icon name="menu" />
      </button>
      <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={15} /><strong>Overview</strong></div>
      <div className="topbar-actions">
        <span className="today-label">{new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date())}</span>
        <button className="icon-button notification-button" aria-label="Notifications"><Icon name="bell" size={19} /><span className="notification-dot" /></button>
        <div className="avatar avatar-blue topbar-avatar">JD</div>
      </div>
    </header>
  );
}
