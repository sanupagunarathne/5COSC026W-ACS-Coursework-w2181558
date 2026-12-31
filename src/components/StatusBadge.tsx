import type { TaskStatus } from "../types/Task";

interface StatusBadgeProps {
    status: TaskStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
    const statusClass = status.toLowerCase().replace(/ /g, "-");

    return (
        <span className={`status-badge status-${statusClass}`}>
            {status}
        </span>
    );
}

export default StatusBadge;
