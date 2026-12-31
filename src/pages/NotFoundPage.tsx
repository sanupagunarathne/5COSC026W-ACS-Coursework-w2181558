import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <div className="not-found-page">
            <h1>404 - Page Not Found</h1>
            <p>The requested page does not exist.</p>
            <Link to="/" className="button-primary">Back to Dashboard</Link>
        </div>
    );
}

export default NotFoundPage;
