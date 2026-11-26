import Icon from './Icon.jsx';

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`}>
        <a className="brand" href="#" aria-label="PeopleDesk home" onClick={onClose}>
          <span className="brand-mark"><Icon name="people" size={22} /></span>
          <span>people<span className="brand-accent">desk</span></span>
        </a>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <a className="nav-link nav-link-active" href="#dashboard" onClick={onClose}>
            <Icon name="grid" size={19} /><span>Overview</span>
          </a>
          <a className="nav-link" href="#employees" onClick={onClose}>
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
