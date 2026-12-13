import '../../styles/components/Loader.css';
export default function Loader({
  label = 'Loading…'
}) {
  return <div className="loading-state"
    role="status">
    <span aria-hidden="true">◌</span>
    {label}
  </div>;
}

