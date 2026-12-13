import { useParams } from "react-router-dom";

function EditTaskPage() {
    const { id } = useParams();

    return (
        <div>
            <h1>Edit Task</h1>
            <p>Task ID: {id}</p>
        </div>
    );
}

export default EditTaskPage;