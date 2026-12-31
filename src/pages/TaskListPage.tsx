import { useEffect, useState } from "react";
import { useTaskStore } from "../stores/taskStore";
import TaskCard from "../components/TaskCard";
import { filterTasks } from "../utils/taskFilters";

function TaskListPage() {

    const tasks = useTaskStore((state) => state.tasks);
    const status = useTaskStore((state) => state.status);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    const [search, setSearch] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("All");
    const [selectedPriority, setSelectedPriority] = useState("All");
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const filteredTasks = filterTasks(
        tasks,
        search,
        selectedStatus,
        selectedPriority,
        selectedCategory
    );

    function clearFilters() {
        setSearch("");
        setSelectedStatus("All");
        setSelectedPriority("All");
        setSelectedCategory("All");
    }

    return (
        <div>
            <h1>My Tasks</h1>

            {(status === "idle" || status === "loading") && (
                <p role="status">Loading tasks...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {status === "success" && (
                <div>

                    <div className="task-filters">

                        <div>
                            <label htmlFor="search">
                                Search Tasks
                            </label>

                            <input
                                id="search"
                                type="search"
                                placeholder="Search tasks..."
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                            />
                        </div>

                        <div>
                            <label htmlFor="status-filter">
                                Status
                            </label>

                            <select
                                id="status-filter"
                                value={selectedStatus}
                                onChange={(event) =>
                                    setSelectedStatus(event.target.value)
                                }
                            >
                                <option value="All">All</option>
                                <option value="To Do">To Do</option>
                                <option value="In Progress">
                                    In Progress
                                </option>
                                <option value="Completed">
                                    Completed
                                </option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="priority-filter">
                                Priority
                            </label>

                            <select
                                id="priority-filter"
                                value={selectedPriority}
                                onChange={(event) =>
                                    setSelectedPriority(event.target.value)
                                }
                            >
                                <option value="All">All</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="category-filter">
                                Category
                            </label>

                            <select
                                id="category-filter"
                                value={selectedCategory}
                                onChange={(event) =>
                                    setSelectedCategory(event.target.value)
                                }
                            >
                                <option value="All">All</option>
                                <option value="Academic">Academic</option>
                                <option value="Work">Work</option>
                                <option value="Personal">Personal</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <button
                            type="button"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                    <p role="status">
                        Showing {filteredTasks.length} of {tasks.length} tasks
                    </p>

                    {tasks.length === 0 && (
                        <p>No tasks available.</p>
                    )}

                    {tasks.length > 0 && filteredTasks.length === 0 && (
                        <p>No matching tasks found.</p>
                    )}

                    {filteredTasks.length > 0 && (
                        <div className="task-list">
                            {filteredTasks.map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                />
                            ))}
                        </div>
                    )}

                </div>
            )}

        </div>
    );
}

export default TaskListPage;