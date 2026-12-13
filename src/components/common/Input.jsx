import '../../styles/components/Common.css';
export default function Input({
  label,
  id,
  error,
  ...props
}) {
  const inputId = id || props.name;
  return <label htmlFor={inputId}
    className="field-label">
    {label}
    <input id={inputId}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${inputId}-error` : undefined}
      {...props} />
    {error && <small id={`${inputId}-error`}
      role="alert">
      {error}
    </small>}
  </label>;
}

