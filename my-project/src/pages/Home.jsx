import { useState, useEffect } from 'react';
import UserCard from '../components/UserCard';

function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Defines an async function to fetch users when component mounts
        const fetchUsers = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) throw new Error('Failed to fetch users');
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []); // Empty dependency array ensures it runs once on mount

    if (loading) return <div className="loader">Loading users...</div>;
    if (error) return <div className="error-message">Error: {error}</div>;

    return (
        <div className="home-page">
            <h2>All Users</h2>
            <div className="users-grid">
                {users.map(user => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}

export default Home;
