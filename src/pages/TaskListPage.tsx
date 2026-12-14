import { useEffect, useState } from "react";
import type { Task } from "../types/Task";
import { getTasks } from "../services/TaskService";
import TaskCard from "../components/TaskCard";

function TaskListPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadTasks() {
            try {
                const data = await getTasks();
                setTasks(data);
            } catch {
                setError("Failed to load tasks. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        loadTasks();
    }, []);

    return (
        <div>
            <h1>My Tasks</h1>

            {loading && <p role="status">Loading tasks...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && tasks.length === 0 && (
                <p>No tasks available.</p>
            )}

            {!loading && !error && tasks.length > 0 && (
                <div className="task-list">
                    {tasks.map((task) => (
                     <TaskCard key={task.id} task={task} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default TaskListPage;