import { useAuth } from '../../hooks/useAuth';
export default function ProtectedRoute({
  roles,
  children,
  fallback = null
}) {
  const {
    user
  } = useAuth();
  if (!user || (roles && !roles.includes(user.role))) return fallback;
  return children;
}

