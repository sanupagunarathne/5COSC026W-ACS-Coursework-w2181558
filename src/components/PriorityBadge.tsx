import type { TaskPriority } from "../types/Task";

interface PriorityBadgeProps {
    priority: TaskPriority;
}

function PriorityBadge({ priority }: PriorityBadgeProps) {
    const priorityClass = priority.toLowerCase();

    return (
        <span className={`priority-badge priority-${priorityClass}`}>
            {priority}
        </span>
    );
}

export default PriorityBadge;
