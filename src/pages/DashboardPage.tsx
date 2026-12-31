import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useTaskStore } from "../stores/taskStore";
import { getTaskStatistics } from "../utils/taskStatistics";
import StatCard from "../components/StatCard";
import TaskProgress from "../components/TaskProgress";
import TaskCard from "../components/TaskCard";

function DashboardPage() {
    const email = useAuthStore((state) => state.email);
    const token = useAuthStore((state) => state.token);

    const tasks = useTaskStore((state) => state.tasks);
    const status = useTaskStore((state) => state.status);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const statistics = getTaskStatistics(tasks);

    const recentTasks = [...tasks]
        .sort((a, b) =>
            b.createdAt.localeCompare(a.createdAt) ||
            b.id - a.id
        )
        .slice(0, 3);

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>

            {token ? (
                <p>Welcome, {email}</p>
            ) : (
                <p>Welcome to Focus.</p>
            )}

            {(status === "idle" || status === "loading") && (
                <p role="status">Loading dashboard...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {status === "success" && (
                <div>
                    <div className="dashboard-statistics">
                        <StatCard
                            title="Total Tasks"
                            value={statistics.total}
                        />

                        <StatCard
                            title="To Do"
                            value={statistics.toDo}
                        />

                        <StatCard
                            title="In Progress"
                            value={statistics.inProgress}
                        />

                        <StatCard
                            title="Completed"
                            value={statistics.completed}
                        />

                        <StatCard
                            title="Overdue"
                            value={statistics.overdue}
                        />
                    </div>

                    <TaskProgress
                        completed={statistics.completed}
                        total={statistics.total}
                        percentage={statistics.completionPercentage}
                    />

                    <section className="recent-tasks">
                        <h2>Recent Tasks</h2>

                        {recentTasks.length === 0 && (
                            <p>No tasks available.</p>
                        )}

                        {recentTasks.map((task) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                            />
                        ))}

                        <Link to="/tasks">
                            View All Tasks
                        </Link>
                    </section>
                </div>
            )}
        </div>
    );
}

export default DashboardPage;