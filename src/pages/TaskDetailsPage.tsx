import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Task } from "../types/Task";
import { getTaskById } from "../services/TaskService";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";

function TaskDetailsPage() {
    const { id } = useParams();

    const [task, setTask] = useState<Task | undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadTask() {
            setLoading(true);
            setError("");

            try {
                const data = await getTaskById(Number(id));
                setTask(data);
            } catch {
                setError("Failed to load task details.");
            } finally {
                setLoading(false);
            }
        }

        loadTask();
    }, [id]);

    return (
        <div>
            <h1>Task Details</h1>

            {loading && <p role="status">Loading task...</p>}

            {!loading && error && (
                <p role="alert">{error}</p>
            )}

            {!loading && !error && !task && (
                <p>Task not found.</p>
            )}

            {!loading && !error && task && (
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