import type { TaskStatus } from "../types/Task";

interface StatusBadgeProps {
    status: TaskStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span className="status-badge">
            {status}
        </span>
    );
}

export default StatusBadge;