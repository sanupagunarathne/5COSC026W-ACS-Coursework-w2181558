import { useAuthStore } from "../stores/authStore";

function DashboardPage() {
    const email = useAuthStore((state) => state.email);
    const token = useAuthStore((state) => state.token);

    return (
        <div>
            <h1>Dashboard</h1>

            {token ? (
                <p>Welcome, {email}</p>
            ) : (
                <p>Welcome to Focus.</p>
            )}
        </div>
    );
}

export default DashboardPage;