import { useEffect } from 'react';
import Icon from './Icon.jsx';

function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || '?';
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(value));
}

export default function EmployeeDetailsModal({ employee, onClose, onEdit }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal-card details-modal" role="dialog" aria-modal="true" aria-labelledby="employee-details-title">
        <button className="icon-button details-close" onClick={onClose} aria-label="Close dialog"><Icon name="close" /></button>
        <div className="details-content">
          <div className="details-heading">
            <div className="avatar details-avatar">{initials(employee.employeeName)}</div>
            <div className="details-name"><h2 id="employee-details-title">{employee.employeeName}</h2><p>{employee.designation}</p></div>
            <span className={`status-badge ${employee.status === 'Active' ? 'status-active' : 'status-inactive'}`}><span />{employee.status}</span>
          </div>
          <div className="details-sections">
            <section className="details-section">
              <h3 className="details-section-title">Personal Info</h3>
              <dl className="details-grid">
                <div><dt>Full name</dt><dd>{employee.employeeName}</dd></div>
                {employee.createdAt && <div><dt>Profile added</dt><dd>{formatDate(employee.createdAt)}</dd></div>}
              </dl>
            </section>
            <section className="details-section">
              <h3 className="details-section-title">Job Details</h3>
              <dl className="details-grid">
                <div><dt>Designation</dt><dd>{employee.designation}</dd></div>
                <div><dt>Department</dt><dd>{employee.department}</dd></div>
                <div><dt>Joining date</dt><dd>{formatDate(employee.joiningDate)}</dd></div>
              </dl>
            </section>
            <section className="details-section">
              <h3 className="details-section-title">Contact</h3>
              <dl className="details-grid">
                <div><dt>Email address</dt><dd><a href={`mailto:${employee.email}`}>{employee.email}</a></dd></div>
                <div><dt>Phone number</dt><dd><a href={`tel:${employee.phoneNumber}`}>{employee.phoneNumber}</a></dd></div>
              </dl>
            </section>
          </div>
          <div className="details-footer"><button className="button button-secondary" onClick={onClose}>Close</button><button className="button button-primary" onClick={onEdit}><Icon name="edit" size={16} /> Edit employee</button></div>
        </div>
      </section>
    </div>
  );
}
