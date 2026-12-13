import EntityPage from '../EntityPage';
import '../../styles/pages/AdminPages.css';

export default function FaceAuthEvents() {
  return <EntityPage
    title="Face Auth Activity"
    pageClass="admin-page"
    endpoint="/api/admin/face-auth-events"
    description="Review customer face sign-in challenges and outcomes."
    columns={['actorEmail', 'action', 'details', 'createdAt']}
    emptyText="Face sign-in activity will appear here."
  />;
}
