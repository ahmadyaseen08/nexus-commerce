// Labelled input or textarea with an accessible error message.
export default function FormField({ id, label, type = 'text', multiline = false, rows = 5, value, error, onChange, autoComplete, maxLength }) {
  const shared = {
    id,
    name: id,
    value,
    onChange,
    autoComplete,
    maxLength,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea rows={rows} {...shared} /> : <input type={type} {...shared} />}
      {error && <span id={`${id}-error`} className="error-text">{error}</span>}
    </div>
  );
}
