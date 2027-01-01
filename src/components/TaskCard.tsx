import { Link } from "react-router-dom";
import type { Task } from "../types/Task";

import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import OverdueBadge from "./OverdueBadge";

interface TaskCardProps {
    task: Task;
}

function TaskCard({ task }: TaskCardProps) {
    return (
        <article className="task-card">
            <h2>{task.title}</h2>

            <OverdueBadge task={task} />

            <p>Category: {task.category}</p>

            <p>
                Status: <StatusBadge status={task.status} />
            </p>

            <p>
                Priority: <PriorityBadge priority={task.priority} />
            </p>

            <p>Due Date: {task.dueDate}</p>

            <Link
                to={`/tasks/${task.id}`}
                aria-label={`View Details: ${task.title}`}
            >
                View Details
            </Link>
        </article>
    );
}

export default TaskCard;