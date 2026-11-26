import Icon from './Icon.jsx';

const cardDetails = {
  total: { label: 'Total employees', icon: 'people', iconStyle: 'stat-icon-blue', note: 'Across all departments' },
  active: { label: 'Active employees', icon: 'grid', iconStyle: 'stat-icon-green', note: 'Currently on the team' },
  inactive: { label: 'Inactive employees', icon: 'people', iconStyle: 'stat-icon-orange', note: 'Not currently active' },
  departments: { label: 'Departments', icon: 'briefcase', iconStyle: 'stat-icon-purple', note: 'Teams in your company' },
};

export default function StatCard({ type, value }) {
  const details = cardDetails[type];
  return (
    <article className="stat-card">
      <div className={`stat-icon ${details.iconStyle}`}><Icon name={details.icon} size={20} /></div>
      <div className="stat-label">{details.label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{details.note}</div>
    </article>
  );
}
