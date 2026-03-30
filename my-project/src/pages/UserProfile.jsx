import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function UserProfile() {
    const { id } = useParams(); // Gets the string from /user/:id
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
                if (!response.ok) throw new Error('User not found');
                const data = await response.json();
                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]); // Dependency array: refetches if the id parameter changes

    if (loading) return <div className="loader">Loading profile...</div>;
    if (error) return <div className="error-message">Error: {error}</div>;
    if (!user) return null;

    return (
        <div className="profile-page">
            <Link to="/" className="back-link">
                &larr; Back to Directory
            </Link>

            <div className="profile-card">
                <div className="profile-header">
                    <div className="profile-avatar large">
                        {user.name.charAt(0)}
                    </div>
                    <div>
                        <h2>{user.name}</h2>
                        <p className="username">@{user.username}</p>
                    </div>
                </div>

                <div className="profile-body">
                    <div className="info-group">
                        <h3>Contact Info</h3>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p>
                    </div>

                    <div className="info-group">
                        <h3>Address</h3>
                        <p>{user.address.suite} {user.address.street}</p>
                        <p>{user.address.city}, {user.address.zipcode}</p>
                    </div>

                    <div className="info-group">
                        <h3>Company</h3>
                        <p><strong>{user.company.name}</strong></p>
                        <p className="catch-phrase">"{user.company.catchPhrase}"</p>
                        <p className="meta-badge">{user.company.bs}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserProfile;
