import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useNotificationStore } from "../stores/notificationStore";

function LoginPage() {
    const navigate = useNavigate();

    const login = useAuthStore((state) => state.login);
    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");

        if (email.trim() === "") {
            setError("Email is required.");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        const success = login(email.trim(), password);

        if (success) {
            showNotification("Login successful.");
            navigate("/");
        } else {
            showNotification("Invalid email or password.");
        }
    }

    return (
        <div className="login-page">
            <h1>Login</h1>

            <form onSubmit={handleLogin}>
                <div>
                    <label htmlFor="email">
                        Email{" "}
                        <span className="required-indicator">
                            (required)
                        </span>
                    </label>

                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">
                        Password{" "}
                        <span className="required-indicator">
                            (required)
                        </span>
                    </label>

                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        required
                    />
                </div>

                {error && (
                    <p role="alert">{error}</p>
                )}

                <button type="submit">
                    Login
                </button>
            </form>

            <div className="demo-account">
                <h2>Demo Account</h2>
                <p>Email: demo@focus.example</p>
                <p>Password: demo123</p>
            </div>

            <p className="login-notice">
                This application uses simulated authentication.
                Do not enter real account credentials.
            </p>
        </div>
    );
}

export default LoginPage;
