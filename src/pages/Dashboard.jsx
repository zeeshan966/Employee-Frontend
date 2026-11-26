import { useCallback, useEffect, useMemo, useState } from 'react';
import EmployeeFormModal from '../components/EmployeeFormModal.jsx';
import EmployeeDetailsModal from '../components/EmployeeDetailsModal.jsx';
import EmployeeTable from '../components/EmployeeTable.jsx';
import Icon from '../components/Icon.jsx';
import Sidebar from '../components/Sidebar.jsx';
import StatCard from '../components/StatCard.jsx';
import Topbar from '../components/Topbar.jsx';
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from '../services/employeeService.js';

function employeePayload(employee, status = employee.status) {
  return {
    employeeName: employee.employeeName,
    email: employee.email,
    phoneNumber: employee.phoneNumber,
    department: employee.department,
    designation: employee.designation,
    joiningDate: employee.joiningDate,
    status,
  };
}

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    () => window.location.hash === '#employees' ? 'employees' : 'dashboard',
  );

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      setEmployees(await getEmployees());
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), 4200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const departments = useMemo(
    () => [...new Set(employees.map((employee) => employee.department))].sort((a, b) => a.localeCompare(b)),
    [employees],
  );
  const filteredEmployees = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesSearch = !normalizedSearch
        || employee.employeeName.toLowerCase().includes(normalizedSearch)
        || employee.email.toLowerCase().includes(normalizedSearch);
      return matchesSearch
        && (!statusFilter || employee.status === statusFilter)
        && (!departmentFilter || employee.department === departmentFilter);
    });
  }, [employees, search, statusFilter, departmentFilter]);

  const stats = useMemo(() => ({
    total: employees.length,
    active: employees.filter((employee) => employee.status === 'Active').length,
    inactive: employees.filter((employee) => employee.status === 'Inactive').length,
    departments: departments.length,
  }), [employees, departments]);

  async function handleSave(employeeData) {
    setSaving(true);
    try {
      if (modal.type === 'edit') {
        await updateEmployee(modal.employee._id, employeeData);
        setNotice({ type: 'success', message: `${employeeData.employeeName}’s details were updated.` });
      } else {
        await createEmployee(employeeData);
        setNotice({ type: 'success', message: `${employeeData.employeeName} was added successfully.` });
      }
      setModal(null);
      await loadEmployees();
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
      throw error;
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(employee) {
    if (!window.confirm(`Delete ${employee.employeeName}? This action cannot be undone.`)) return;
    try {
      await deleteEmployee(employee._id);
      setNotice({ type: 'success', message: `${employee.employeeName} was deleted.` });
      await loadEmployees();
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    }
  }

  async function handleToggleStatus(employee) {
    const nextStatus = employee.status === 'Active' ? 'Inactive' : 'Active';
    try {
      await updateEmployee(employee._id, employeePayload(employee, nextStatus));
      setNotice({ type: 'success', message: `${employee.employeeName} is now ${nextStatus.toLowerCase()}.` });
      await loadEmployees();
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    }
  }

  function openEdit(employee) {
    setModal({ type: 'edit', employee });
  }

  function editFromDetails() {
    const employee = modal.employee;
    setModal({ type: 'edit', employee });
  }

  function navigateToSection(section) {
    setActiveSection(section);
    setSidebarOpen(false);
  }

  return (
    <div className="app-shell" id="dashboard">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={navigateToSection}
      />
      <div className="main-column">
        <Topbar
          onMenuClick={() => setSidebarOpen((open) => !open)}
          menuExpanded={sidebarOpen}
          activeSection={activeSection}
        />
        <main className="dashboard-main">
          <section className="page-heading">
            <div className="page-heading-copy"><div className="eyebrow">PEOPLE OPERATIONS</div><h1>Good morning, Jordan <span className="wave">✦</span></h1><p>Here’s what’s happening with your team today.</p></div>
            <button className="button button-primary add-button" onClick={() => setModal({ type: 'create' })}><Icon name="plus" size={18} /> Add employee</button>
          </section>

          <section className="stats-grid" aria-label="Employee statistics">
            <StatCard type="total" value={stats.total} />
            <StatCard type="active" value={stats.active} />
            <StatCard type="inactive" value={stats.inactive} />
            <StatCard type="departments" value={stats.departments} />
          </section>

          <section className="employees-panel" id="employees">
            <div className="panel-heading">
              <div><h2>All employees</h2><p>Manage your people and their information.</p></div>
              <span className="employee-count">{filteredEmployees.length} {filteredEmployees.length === 1 ? 'employee' : 'employees'}</span>
            </div>
            <div className="table-toolbar">
              <label className="search-field"><Icon name="search" size={18} /><input type="search" placeholder="Search name or email..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search employees by name or email" /><kbd>⌘ K</kbd></label>
              <div className="filter-controls">
                <label className="filter-select"><Icon name="filter" size={17} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status"><option value="">All statuses</option><option value="Active">Active</option><option value="Inactive">Inactive</option></select></label>
                <label className="filter-select department-select"><select value={departmentFilter} onChange={(event) => setDepartmentFilter(event.target.value)} aria-label="Filter by department"><option value="">All departments</option>{departments.map((department) => <option key={department} value={department}>{department}</option>)}</select></label>
              </div>
            </div>
            {loadError ? (
              <div className="load-error" role="alert"><div><strong>We couldn’t load your employees</strong><span>{loadError}</span></div><button className="button button-secondary" onClick={loadEmployees}>Try again</button></div>
            ) : loading ? (
              <div className="loading-state"><span className="spinner" /><span>Loading employees…</span></div>
            ) : (
              <EmployeeTable employees={filteredEmployees} onView={(employee) => setModal({ type: 'details', employee })} onEdit={openEdit} onDelete={handleDelete} onToggleStatus={handleToggleStatus} />
            )}
            {!loading && !loadError && employees.length === 0 && (
              <div className="first-employee-hint"><button className="button button-primary" onClick={() => setModal({ type: 'create' })}><Icon name="plus" size={17} /> Add your first employee</button></div>
            )}
            {!loading && !loadError && employees.length > 0 && filteredEmployees.length === 0 && (
              <div className="clear-filters"><button className="text-button" onClick={() => { setSearch(''); setStatusFilter(''); setDepartmentFilter(''); }}>Clear all filters</button></div>
            )}
          </section>
          <footer className="page-footer"><span>© {new Date().getFullYear()} BMDU EmpSys</span><span>People first, always.</span></footer>
        </main>
      </div>
      {modal?.type === 'create' || modal?.type === 'edit' ? <EmployeeFormModal employee={modal.type === 'edit' ? modal.employee : null} onClose={() => setModal(null)} onSubmit={handleSave} saving={saving} /> : null}
      {modal?.type === 'details' ? <EmployeeDetailsModal employee={modal.employee} onClose={() => setModal(null)} onEdit={editFromDetails} /> : null}
      {notice && <div className={`toast toast-${notice.type}`} role="status"><span className="toast-indicator" />{notice.message}<button className="toast-close" aria-label="Dismiss message" onClick={() => setNotice(null)}><Icon name="close" size={16} /></button></div>}
    </div>
  );
}
