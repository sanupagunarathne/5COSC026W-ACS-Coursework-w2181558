import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useTaskStore } from "../stores/taskStore";
import { useAuthStore } from "../stores/authStore";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
import OverdueBadge from "../components/OverdueBadge";
import { useNotificationStore } from "../stores/notificationStore";

function TaskDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const token = useAuthStore((state) => state.token);

    const tasks = useTaskStore((state) => state.tasks);
    const status = useTaskStore((state) => state.status);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);
    const deleteTask = useTaskStore((state) => state.deleteTask);
    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );

    const [deleteError, setDeleteError] = useState("");

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const task = tasks.find((task) => task.id === Number(id));

    function handleDeleteTask() {
    if (!token) {
        navigate("/login");
        return;
    }

    setDeleteError("");

    const confirmed = window.confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
        return;
    }

    try {
        deleteTask(Number(id));

        showNotification(
            "Task deleted successfully."
        );

        navigate("/tasks");
    } catch {
        setDeleteError(
            "Failed to delete task. Please try again."
        );
    }
}

    return (
        <div className="task-details-page">
            <h1>Task Details</h1>

            {(status === "idle" || status === "loading") && (
                <p role="status">Loading task...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {deleteError && (
                <p role="alert">{deleteError}</p>
            )}

            {status === "success" && !task && (
                <p>Task not found.</p>
            )}

            {status === "success" && task && (
                <article>
                    <h2>{task.title}</h2>
                    <OverdueBadge task={task} />

                    <p>Description: {task.description}</p>
                    <p>Category: {task.category}</p>

                    <p>
                        Status: <StatusBadge status={task.status} />
                    </p>

                    <p>
                        Priority: <PriorityBadge priority={task.priority} />
                    </p>

                    <p>Due Date: {task.dueDate}</p>
                    <p>Created At: {task.createdAt}</p>

                    {token && (
                        <div className="task-actions">
                            <Link
                                to={`/tasks/${task.id}/edit`}
                                className="button-primary"
                            >
                                Edit Task
                            </Link>

                            <button
                                type="button"
                                className="button-danger"
                                onClick={handleDeleteTask}
                            >
                                Delete Task
                            </button>
                        </div>
                    )}

                    {!token && (
                        <p>
                            <Link to="/login">Login</Link> to
                            edit or delete this task.
                        </p>
                    )}

                </article>
            )}

            <Link to="/tasks" className="button-secondary">
                Back to My Tasks
            </Link>
        </div>
    );
}

export default TaskDetailsPage;
