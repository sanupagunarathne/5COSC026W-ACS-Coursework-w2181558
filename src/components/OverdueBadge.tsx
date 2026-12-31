import type { Task } from "../types/Task";
import { isTaskOverdue } from "../utils/taskDates";

interface OverdueBadgeProps {
    task: Task;
}

function OverdueBadge({ task }: OverdueBadgeProps) {
    if (!isTaskOverdue(task)) {
        return null;
    }

    return (
        <span className="overdue-badge">
            Overdue
        </span>
    );
}

export default OverdueBadge;