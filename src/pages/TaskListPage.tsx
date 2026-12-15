import { useEffect } from "react";
import { useTaskStore } from "../stores/taskStore";
import TaskCard from "../components/TaskCard";

function TaskListPage() {
    const tasks = useTaskStore((state) => state.tasks);
    const status = useTaskStore((state) => state.status);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    return (
        <div>
            <h1>My Tasks</h1>

            {(status === "idle" || status === "loading") && (
                <p role="status">Loading tasks...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {status === "success" && tasks.length === 0 && (
                <p>No tasks available.</p>
            )}

            {status === "success" && tasks.length > 0 && (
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