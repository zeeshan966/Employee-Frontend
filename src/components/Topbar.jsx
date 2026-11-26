import Icon from './Icon.jsx';

export default function Topbar({ onMenuClick, menuExpanded, activeSection }) {
  const today = new Date();
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(today);
  const sectionName = activeSection === 'employees' ? 'Employees' : 'Overview';

  return (
    <header className="topbar">
      <button
        className="icon-button mobile-menu"
        onClick={onMenuClick}
        aria-label={menuExpanded ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuExpanded}
        aria-controls="main-navigation"
      >
        <Icon name="menu" />
      </button>
      <div className="topbar-context">
        <div className="topbar-app-name"><span className="topbar-live-dot" />BMDU EmpSys</div>
        <div className="breadcrumb">
          <span>Workspace</span>
          <Icon name="chevron" size={15} />
          <strong>{sectionName}</strong>
        </div>
      </div>
      <div className="topbar-actions">
        <div className="today-pill"><Icon name="calendar" size={16} /><time dateTime={today.toISOString().slice(0, 10)}>{formattedDate}</time></div>
        <button className="icon-button notification-button" aria-label="Notifications">
          <Icon name="bell" size={19} /><span className="notification-dot" />
        </button>
        <div className="topbar-profile">
          <div className="avatar avatar-blue topbar-avatar">JD</div>
          <div className="topbar-profile-copy"><strong>Jordan Davis</strong><span>Administrator</span></div>
        </div>
      </div>
    </header>
  );
}
