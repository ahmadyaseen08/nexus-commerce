import { formatStatus } from '../../utils/formatters';

export default function StatusSelect({ options, value, onChange, label }) {
  return (
    <select className="status-select" value={value} aria-label={label} onChange={(e) => onChange(e.target.value)}>
      {options.map((s) => (
        <option key={s} value={s}>{formatStatus(s)}</option>
      ))}
    </select>
  );
}
