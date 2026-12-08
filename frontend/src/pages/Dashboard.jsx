// Import the authentication custom hook
import useAuth from '../hooks/useAuth';

// Define the research dashboard
const Dashboard = () => {
    // Retrieve the authenticated user
    const { user } = useAuth();

    return (
        <main>
            <h1>Research Dashboard</h1>

            <p className="text-muted">
                Monitor your research projects and task progress.
            </p>

            <section className="card">
                <h2>Welcome, {user.name}</h2>

                <p className="text-muted">
                    Your research workspace is ready.
                </p>

                <p className="text-small">
                    Signed in as {user.email}
                </p>
            </section>
        </main>
    );
};

// Export the research dashboard
export default Dashboard;