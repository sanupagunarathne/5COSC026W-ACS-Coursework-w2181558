interface TaskProgressProps {
    completed: number;
    total: number;
    percentage: number;
}

function TaskProgress({
    completed,
    total,
    percentage
}: TaskProgressProps) {
    return (
        <section className="task-progress">
            <h2>Task Completion</h2>

            <p>{percentage}% completed</p>

            <progress
                value={percentage}
                max={100}
                aria-label="Task completion progress"
            />

            <p>
                {completed} of {total} tasks completed
            </p>
        </section>
    );
}

export default TaskProgress;