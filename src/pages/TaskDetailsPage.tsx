import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useTaskStore } from "../stores/taskStore";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";

function TaskDetailsPage() {
    const { id } = useParams();

    const tasks = useTaskStore((state) => state.tasks);
    const status = useTaskStore((state) => state.status);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const task = tasks.find((task) => task.id === Number(id));

    return (
        <div>
            <h1>Task Details</h1>

            {(status === "idle" || status === "loading") && (
                <p role="status">Loading task...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {status === "success" && !task && (
                <p>Task not found.</p>
            )}

            {status === "success" && task && (
                <article>
                    <h2>{task.title}</h2>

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
                </article>
            )}

            <Link to="/tasks">Back to My Tasks</Link>
        </div>
    );
}

export default TaskDetailsPage;