import Icon from './Icon.jsx';

export default function Sidebar({ isOpen, onClose, activeSection, onNavigate }) {
  return (
    <>
      {isOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`}>
        <a className="brand" href="#dashboard" aria-label="BMDU EmpSys home" onClick={() => onNavigate('dashboard')}>
          <span className="brand-mark"><Icon name="people" size={22} /></span>
          <span className="brand-name">BMDU <span className="brand-accent">EmpSys</span></span>
        </a>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav" id="main-navigation" aria-label="Main navigation">
          <a
            className={`nav-link${activeSection === 'dashboard' ? ' nav-link-active' : ''}`}
            href="#dashboard"
            aria-current={activeSection === 'dashboard' ? 'page' : undefined}
            onClick={() => onNavigate('dashboard')}
          >
            <Icon name="grid" size={19} /><span>Overview</span>
          </a>
          <a
            className={`nav-link${activeSection === 'employees' ? ' nav-link-active' : ''}`}
            href="#employees"
            aria-current={activeSection === 'employees' ? 'page' : undefined}
            onClick={() => onNavigate('employees')}
          >
            <Icon name="people" size={19} /><span>Employees</span>
          </a>
        </nav>
        <div className="sidebar-footer">
          <div className="help-card">
            <div className="help-icon">?</div>
            <div><strong>Need a hand?</strong><span>We’re here to help.</span></div>
            <Icon name="chevron" size={17} />
          </div>
          <div className="user-profile">
            <div className="avatar avatar-navy">JD</div>
            <div className="user-meta"><strong>Jordan Davis</strong><span>HR Administrator</span></div>
            <button className="icon-button profile-menu" aria-label="Profile options">•••</button>
          </div>
        </div>
      </aside>
    </>
  );
}
