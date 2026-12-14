import type { TaskPriority } from "../types/Task";

interface PriorityBadgeProps {
    priority: TaskPriority;
}

function PriorityBadge({ priority }: PriorityBadgeProps) {
    return (
        <span className="priority-badge">
            {priority}
        </span>
    );
}

export default PriorityBadge;