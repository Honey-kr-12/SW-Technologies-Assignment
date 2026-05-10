import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Profile() {
  const { user, isAdmin } = useAuth();

  return (
    <section className="auth-page profile-page">
      <div className="auth-card profile-card">
        <span className="section-tag">Profile</span>
        <h1>Hello, {user?.name}</h1>
        <div className="profile-list">
          <div>
            <span>Name</span>
            <strong>{user?.name}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{user?.email}</strong>
          </div>
          <div>
            <span>Role</span>
            <strong>{user?.role}</strong>
          </div>
        </div>
        {isAdmin && (
          <Link to="/admin" className="primary-btn">
            Open Admin Dashboard
          </Link>
        )}
      </div>
    </section>
  );
}

export default Profile;
