import { useNotificationStore } from "../stores/notificationStore";

function Notification() {
    const message = useNotificationStore(
        (state) => state.message
    );

    const clearNotification = useNotificationStore(
        (state) => state.clearNotification
    );

    return (
        <div className="notification-container">
            <div role="status">
                {message && (
                    <p className="notification-message">
                        {message}
                    </p>
                )}
            </div>

            {message && (
                <button
                    type="button"
                    onClick={clearNotification}
                    aria-label="Dismiss notification"
                >
                    Dismiss
                </button>
            )}
        </div>
    );
}

export default Notification;