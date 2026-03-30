import { Link } from 'react-router-dom';

function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-avatar">
        {user.name.charAt(0)}
      </div>
      <div className="user-info">
        <h3>{user.name}</h3>
        <p className="user-email">{user.email}</p>
        <p className="user-company">{user.company.name}</p>
      </div>
      <Link to={`/user/${user.id}`} className="view-profile-btn">
        View Profile
      </Link>
    </div>
  );
}

export default UserCard;
