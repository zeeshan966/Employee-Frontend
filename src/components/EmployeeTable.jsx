import Icon from './Icon.jsx';

function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || '?';
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}

export default function EmployeeTable({ employees, onView, onEdit, onDelete, onToggleStatus }) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Icon name="people" size={25} /></div>
        <h3>No employees found</h3>
        <p>Try adjusting your search or filters, or add a new employee to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="employee-table">
        <thead>
          <tr>
            <th>EMPLOYEE</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>JOINING DATE</th><th>STATUS</th><th className="actions-heading">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td>
                <button className="employee-identity" onClick={() => onView(employee)} aria-label={`View ${employee.employeeName}`}>
                  <span className="avatar employee-avatar">{initials(employee.employeeName)}</span>
                  <span className="employee-copy"><strong>{employee.employeeName}</strong><span>{employee.email}</span></span>
                </button>
              </td>
              <td><span className="department-cell">{employee.department}</span></td>
              <td><span className="designation-cell">{employee.designation}</span></td>
              <td><span className="date-cell"><Icon name="calendar" size={15} />{formatDate(employee.joiningDate)}</span></td>
              <td>
                <button className={`status-badge ${employee.status === 'Active' ? 'status-active' : 'status-inactive'}`} onClick={() => onToggleStatus(employee)} aria-label={`Change ${employee.employeeName} status; currently ${employee.status}`}>
                  <span />{employee.status}
                </button>
              </td>
              <td>
                <div className="row-actions">
                  <button className="icon-button row-action" onClick={() => onView(employee)} aria-label={`View ${employee.employeeName}`} title="View details"><Icon name="eye" size={17} /></button>
                  <button className="icon-button row-action" onClick={() => onEdit(employee)} aria-label={`Edit ${employee.employeeName}`} title="Edit employee"><Icon name="edit" size={16} /></button>
                  <button className="icon-button row-action row-action-danger" onClick={() => onDelete(employee)} aria-label={`Delete ${employee.employeeName}`} title="Delete employee"><Icon name="trash" size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
