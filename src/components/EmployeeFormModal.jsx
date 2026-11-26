import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

const emptyForm = {
  employeeName: '',
  email: '',
  phoneNumber: '',
  department: '',
  designation: '',
  joiningDate: '',
  status: 'Active',
};

function dateForInput(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

export default function EmployeeFormModal({ employee, onClose, onSubmit, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const isEditing = Boolean(employee);

  useEffect(() => {
    if (employee) {
      setForm({
        employeeName: employee.employeeName || '',
        email: employee.email || '',
        phoneNumber: employee.phoneNumber || '',
        department: employee.department || '',
        designation: employee.designation || '',
        joiningDate: dateForInput(employee.joiningDate),
        status: employee.status || 'Active',
      });
    } else {
      setForm(emptyForm);
    }
  }, [employee]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && !saving) onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, saving]);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');
    try {
      await onSubmit(form);
    } catch (error) {
      setFormError(error.message);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !saving && onClose()}>
      <section className="modal-card form-modal" role="dialog" aria-modal="true" aria-labelledby="employee-form-title">
        <div className="modal-header">
          <div><span className="modal-eyebrow">{isEditing ? 'EMPLOYEE PROFILE' : 'TEAM MANAGEMENT'}</span><h2 id="employee-form-title">{isEditing ? 'Edit employee' : 'Add employee'}</h2><p>{isEditing ? 'Update this team member’s information.' : 'Add a new member to your organization.'}</p></div>
          <button className="icon-button modal-close" onClick={onClose} aria-label="Close dialog" disabled={saving}><Icon name="close" /></button>
        </div>
        <form className="employee-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="form-field form-field-wide">Full name<span className="required-mark">*</span><input name="employeeName" value={form.employeeName} onChange={updateField} placeholder="e.g. Alex Morgan" required maxLength="100" autoFocus /></label>
            <label className="form-field">Email address<span className="required-mark">*</span><input name="email" type="email" value={form.email} onChange={updateField} placeholder="alex@company.com" required maxLength="254" /></label>
            <label className="form-field">Phone number<span className="required-mark">*</span><input name="phoneNumber" type="tel" value={form.phoneNumber} onChange={updateField} placeholder="+1 (555) 000-0000" required pattern="\+?[0-9\s().-]{7,25}" title="Enter a phone number containing 7–15 digits." /></label>
            <label className="form-field">Department<span className="required-mark">*</span><input name="department" value={form.department} onChange={updateField} placeholder="e.g. Engineering" required maxLength="80" /></label>
            <label className="form-field">Designation<span className="required-mark">*</span><input name="designation" value={form.designation} onChange={updateField} placeholder="e.g. Product Designer" required maxLength="100" /></label>
            <label className="form-field">Joining date<span className="required-mark">*</span><input name="joiningDate" type="date" value={form.joiningDate} onChange={updateField} required /></label>
            <label className="form-field">Status<span className="required-mark">*</span><select name="status" value={form.status} onChange={updateField} required><option>Active</option><option>Inactive</option></select></label>
          </div>
          {formError && <div className="form-error" role="alert">{formError}</div>}
          <div className="modal-footer"><span className="form-required-note"><span className="required-mark">*</span> Required fields</span><div className="modal-buttons"><button type="button" className="button button-secondary" onClick={onClose} disabled={saving}>Cancel</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? 'Saving…' : isEditing ? 'Save changes' : 'Add employee'}</button></div></div>
        </form>
      </section>
    </div>
  );
}
